---
title: Running AWS without surprises
date: 2026-12-02
series: Architecture decisions
tags: [aws, iac, security, cost, observability]
summary: The habits that keep an AWS account predictable. Separate environments, infrastructure as code, least-privilege IAM and KMS, config in Parameter Store, budgets and tags, alarms and log retention, small Lambda packages and a deploy pipeline with contract tests.
draft: false
---

**TL;DR.** Most AWS surprises are a bill, a permission or a deploy that nobody expected. You prevent all three the same way: make everything explicit. Keep environments separate, define every resource in code, give each function only the permissions it needs, keep config and secrets out of the code, tag everything and set a budget, add alarms and a log retention policy before launch, keep Lambda packages small, and deploy through a pipeline that runs contract tests. None of it is clever. It just has to be there before the first incident, not after it.

Most of what I know here comes from shipping on AWS. On UTEC by UltraTech, a construction platform used by 6M+ people, we moved to nested CloudFormation stacks, made the CI/CD pipeline leaner, cut Lambda package sizes and added Postman contract tests. Deployments got 40% faster. Elsewhere I cut AWS spend by 25% with no loss in performance. This is the checklist I work from.

<!-- REVIEW(onkar): add your story about the 25% AWS cost cut: which project it was and what you changed. -->

## 1. Separate environments

Development, staging and production should not share resources. A test that deletes a table, a load test that fills a queue or a developer's experiment should never touch production.

The simplest strong boundary is a separate AWS account per environment. At minimum, every resource name includes the environment and every stack is deployed per environment from the same template, with parameters for what differs (instance sizes, alarm thresholds, domain names). If a value differs between environments, it is a parameter. If it is the same, it is in the template.

## 2. Infrastructure as code

If a resource was created by clicking in the console, nobody knows exactly how to create it again. Define everything in code and deploy it from the pipeline.

**CloudFormation with nested stacks.** A [nested stack](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html) is a stack created from another stack with the `AWS::CloudFormation::Stack` resource. It lets you split one large template into smaller ones (networking, data, API, workers) that a parent stack ties together. It also helps with limits: the [CloudFormation quotas](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html) allow 500 resources per template, and a growing serverless app with many functions, roles and alarms reaches that sooner than you think.

```yaml
# parent.yaml
Resources:
  Data:
    Type: AWS::CloudFormation::Stack
    Properties:
      TemplateURL: ./data.yaml
      Parameters:
        Stage: !Ref Stage
  Api:
    Type: AWS::CloudFormation::Stack
    Properties:
      TemplateURL: ./api.yaml
      Parameters:
        Stage: !Ref Stage
        TableName: !GetAtt Data.Outputs.TableName
```

Moving to nested CloudFormation was one of the changes behind UTEC's 40% faster deployments.

**SAM or the Serverless Framework** sit on top for serverless apps. [AWS SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html) is "an extension of CloudFormation" with a shorter syntax for functions, APIs and events. I used the Serverless Framework when I moved Vkonnect Health's backend from EC2 to Lambda. Pick one and use it everywhere; mixing tools per service makes the account harder to read.

## 3. Least-privilege IAM, and KMS for data

The [IAM best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) start with "apply least-privilege permissions": grant only the permissions required to perform a task. In practice:

- one IAM role per function or service, never a shared "lambda-role" with everything attached;
- actions and resources listed explicitly, not `*`;
- permissions reviewed when a feature is removed, not only when one is added.

```yaml
OrdersFunctionRole:
  Type: AWS::IAM::Role
  Properties:
    AssumeRolePolicyDocument:
      Version: "2012-10-17"
      Statement:
        - Effect: Allow
          Principal: { Service: lambda.amazonaws.com }
          Action: sts:AssumeRole
    Policies:
      - PolicyName: orders-table
        PolicyDocument:
          Version: "2012-10-17"
          Statement:
            - Effect: Allow
              Action: [dynamodb:GetItem, dynamodb:PutItem]
              Resource: !GetAtt OrdersTable.Arn
```

Encrypt data at rest with KMS keys, and give the key policy the same care as the role: only the services and roles that must decrypt can decrypt.

## 4. Config and secrets in Parameter Store

Configuration that changes per environment, and secrets that must never be in a repository, belong outside the code. [Systems Manager Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html) stores `String`, `StringList` and `SecureString` parameters; a `SecureString` is encrypted with AWS KMS. The standard tier has no additional charge. For credentials such as database passwords and API keys, the same page points to AWS Secrets Manager.

```ts
import { GetParameterCommand, SSMClient } from "@aws-sdk/client-ssm";

const ssm = new SSMClient({});
let cachedUrl: string | undefined;

/** Read once per execution environment, not on every request. */
export async function getDatabaseUrl(): Promise<string> {
  if (cachedUrl) return cachedUrl;
  const result = await ssm.send(
    new GetParameterCommand({ Name: `/${process.env.STAGE}/db/url`, WithDecryption: true }),
  );
  if (!result.Parameter?.Value) throw new Error("Missing parameter /db/url");
  cachedUrl = result.Parameter.Value;
  return cachedUrl;
}
```

A path per environment (`/prod/db/url`, `/staging/db/url`) plus the IAM policy from the previous section means a staging function cannot even read production config.

## 5. Budgets, tags and Cost Explorer

The bill is the most common AWS surprise. Three habits make it predictable:

- **A budget with alerts.** [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) can alert you on actual spend and on forecasted spend, before it is incurred. Note the docs say there can be a delay between a charge and the alert, so a budget is an early warning, not a hard stop.
- **Tags on every resource.** Tag by environment, service and owner, then [activate them as cost allocation tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/activating-tags.html). Tags only show in billing once activated, and it can take up to 24 hours for a key to appear and another 24 for it to activate, so do it early.
- **A regular look at Cost Explorer**, grouped by service and by tag, so a cost that is growing is noticed before it becomes the biggest line.

## 6. CloudWatch alarms and log retention

**Alarms first.** Before launch, every service gets alarms on the signals that mean users are affected: error rate, latency, throttles, and for queues the age of the oldest message. An alarm with no action is a chart; route it to whoever is on call.

**Retention always.** By default, the [CloudWatch Logs docs](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html) say log data is kept indefinitely. Logs from every function and service pile up, and you pay to store them. Set a retention period on every log group, in the template, so new services get it automatically:

```yaml
OrdersLogGroup:
  Type: AWS::Logs::LogGroup
  Properties:
    LogGroupName: !Sub /aws/lambda/${OrdersFunction}
    RetentionInDays: 30
```

## 7. Lambda package size and cold starts

The [Lambda execution environment docs](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html) list the size of the function package, including imported libraries, dependencies and layers, as a factor in initialisation latency. A small package means faster cold starts and faster deploys. The [quotas page](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) also caps a .zip package at 50 MB zipped and 250 MB unzipped, including layers.

For TypeScript, bundle each function with esbuild, as the [Lambda TypeScript guide](https://docs.aws.amazon.com/lambda/latest/dg/typescript-package.html) shows, so the package is one file with only the code it uses:

```sh
esbuild src/orders/handler.ts --bundle --minify --sourcemap --platform=node --outfile=dist/orders/index.js
```

Import individual AWS SDK v3 clients (`@aws-sdk/client-dynamodb`), not a whole SDK. Smaller Lambda packages were another part of the UTEC deploy speed-up.

## 8. A deploy pipeline with contract tests

A safe pipeline does the same steps, in the same order, for every change:

1. Install, type-check, lint and run unit tests.
2. Build and bundle each function.
3. Deploy to staging with the same templates as production.
4. Run API contract tests against staging.
5. Deploy to production only if every step passed.

On UTEC we added Postman contract tests to the pipeline, so regressions were caught before release. Combined with nested stacks and smaller packages, the pipeline got leaner and deployments got 40% faster.

Inside the API, validation at the boundary is the other half. On UTEC, a Joi validation layer checked incoming requests, which was part of hardening the API against VAPT findings.

<!-- REVIEW(onkar): add your story about how the UTEC pipeline looked before and after, and which step saved the most time. -->

## Key takeaways

- Keep environments apart, and build each one from the same code with parameters.
- Define every resource in CloudFormation (nested stacks for size), SAM or the Serverless Framework.
- One least-privilege role per function; secrets in Parameter Store or Secrets Manager, encrypted with KMS.
- Tag everything, activate the tags early, and set a budget that alerts on forecasts.
- Add alarms and log retention before launch; keep Lambda bundles small; deploy only through a pipeline with contract tests.

## Further reading

- [Nested stacks](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html) and [CloudFormation quotas](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html), AWS CloudFormation docs
- [What is AWS SAM?](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html), AWS SAM docs
- [Security best practices in IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html), AWS IAM docs
- [Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html), AWS Systems Manager docs
- [Managing your costs with AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) and [Activating cost allocation tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/activating-tags.html), AWS docs
- [Working with log groups and log streams](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html), Amazon CloudWatch Logs docs
- [Lambda execution environment lifecycle](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html) and [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html), AWS Lambda docs
