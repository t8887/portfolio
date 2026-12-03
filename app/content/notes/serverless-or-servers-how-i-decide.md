---
title: Serverless or servers? How I decide
date: 2026-12-02
series: Architecture decisions
tags: [aws, serverless, lambda, architecture]
summary: A decision table for Lambda versus containers versus servers (traffic shape, cold starts, long jobs, concurrency, cost, ops load and team skills), and what moving a telemedicine backend from EC2 to Lambda taught me.
draft: false
---

**TL;DR.** I choose Lambda when traffic is spiky or event-driven, each piece of work is short, and the team wants to spend its time on features rather than on machines. I choose containers on ECS with Fargate when the work is long-running, holds connections open, or runs at a steady load where per-request pricing stops being cheap. I choose plain servers only when I need control the other two do not give me. The decision is made per workload, not per company, and most systems end up with a mix.

I have shipped on both sides. My first role was on Vkonnect Health, a telemedicine platform, where I moved the Node.js backend from EC2 to AWS Lambda with zero-downtime releases. Later, on UTEC by UltraTech, I worked on event-driven workflows built on Lambda, SQS, SNS and EventBridge. This is the checklist I use when someone asks "should this be serverless?".

## The decision table

| Question                | Points to Lambda                                         | Points to containers or servers                               |
| ----------------------- | -------------------------------------------------------- | ------------------------------------------------------------- |
| Traffic shape           | Spiky, bursty, quiet at night, event-driven              | Steady and high around the clock                              |
| Latency and cold starts | An occasional slower first request is acceptable         | Every request has a tight latency budget                      |
| How long one job runs   | Seconds to a few minutes                                 | Long jobs, streams, connections held open                     |
| Concurrency             | Many small independent requests                          | Few long-lived workers, or a shared in-memory state           |
| Cost curve              | Low or uneven volume: pay per request, nothing when idle | High steady volume: a reserved, always-on capacity is cheaper |
| Ops load                | Small team, no one wants to patch servers                | A platform team already runs containers well                  |
| Team skills             | Comfortable with events, IaC and distributed debugging   | Comfortable with Docker and long-running services             |

![A decision flow. Start: a new workload. First question: does one unit of work finish well within the Lambda timeout? If no, use containers on ECS with Fargate. If yes: is traffic spiky or event-driven? If yes, use Lambda. If no: is the load high and steady? If yes, use containers; if no, use Lambda. A side note says plain EC2 is for when you need control of the machine.](/notes/serverless-or-servers-how-i-decide/decision-flow.svg "Figure 1. The questions in the order I ask them. Duration rules Lambda in or out first; traffic shape and steady load decide the rest.")

Let me go through the rows that most often decide it.

## Traffic shape

Lambda scales by running more copies of your function. The [Lambda concurrency docs](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html) define concurrency as the number of in-flight requests your function is handling at the same time, and give a rule of thumb: concurrency = requests per second × average duration in seconds. 100 requests per second at 200 ms each needs about 20 concurrent executions.

That model is perfect for spiky traffic. A form submission burst, a nightly import, a queue that fills and drains: Lambda follows the curve, and you pay nothing while it is quiet. Steady, high traffic is where a container that serves many requests at once starts to look better.

## Latency and cold starts

When Lambda needs a new execution environment, it runs an Init phase first. The [execution environment docs](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html) describe a cold start as downloading your code, starting the environment and running the initialisation code outside the handler. They put the duration between under 100 ms and over a second, and say cold starts typically occur in under 1% of invocations.

You can reduce cold starts:

- **Make the package small.** The same page lists the size of the function package (imported libraries, dependencies and layers) as a factor in init latency. Bundle and minify TypeScript with esbuild, as the [TypeScript packaging guide](https://docs.aws.amazon.com/lambda/latest/dg/typescript-package.html) shows, and import only the SDK clients you use.
- **Initialise once.** The [best practices page](https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html) says to create SDK clients and database connections outside the handler, so warm invocations reuse them.
- **Pay to keep environments warm.** [Provisioned concurrency](https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html) pre-initialises environments and reduces cold-start latency, at an extra charge.

On UTEC, smaller Lambda packages were part of the work that made deployments 40% faster. Smaller bundles also start faster.

```ts
// Created once per execution environment, reused by every warm invocation.
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";

const dynamo = new DynamoDBClient({});

export const handler = async (event: { id: string }) => {
  // only per-request work in here
  return getItem(dynamo, event.id);
};
```

If a workload cannot accept an occasional slow request and you do not want to pay for provisioned concurrency, a container that is always running is the simpler answer.

## How long one job runs

Every invocation has a time limit. The [Lambda quotas page](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) now lists a function timeout of 1,800 seconds (30 minutes). For years the limit was 15 minutes, which is the number most people remember; check the quotas page rather than memory. Either way, work that might run longer, or that streams, or that holds a connection open for a long time, fits a container better.

A job that is long only because it is big can often be split. A large import becomes many small messages on SQS, each handled by one short invocation. That is often a better design anyway, because a failure retries one batch instead of the whole job.

The P&G (Olay) catalog migration I worked on ran as an Azure Functions pipeline built the same way: batching, controlled parallelism and cursor pagination, ending with 100% data consistency at cutover.

## Concurrency and the things behind it

Lambda scales fast. The concurrency page gives a default account limit of 1,000 concurrent executions per Region. Your database may not scale like that. A thousand functions each opening a database connection can exhaust it.

Two controls help. **Reserved concurrency**, which the docs describe as both a lower and an upper bound, caps how many copies of a function can run. And putting a queue between a burst and the database lets the consumer work at a pace the database can take.

## Cost curve

Lambda is billed per request and duration, and costs nothing at zero traffic. A container on Fargate costs the same per hour whether it serves one request or a thousand. So the curves cross: below some steady volume Lambda is cheaper; above it, always-on capacity wins. Where they cross depends on memory, duration and traffic, so estimate it with your own numbers rather than a rule of thumb.

## When containers on ECS with Fargate win

[Fargate](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html) runs containers on ECS "without having to manage servers or clusters of Amazon EC2 instances". It keeps most of the "no servers to patch" benefit while removing Lambda's per-invocation model. I reach for it when:

- a process must run for a long time or hold WebSocket or database connections open;
- load is steady and high;
- the service already runs in Docker, or depends on binaries that are awkward to package for Lambda;
- in-memory state or a warm cache inside the process matters.

Plain EC2 is for when you need control of the machine itself: a specific kernel setting, a licence tied to a host, or hardware the other two do not offer.

## The EC2 to Lambda move on Vkonnect

On Vkonnect Health the Node.js backend ran on EC2. I moved it to AWS Lambda using the Serverless Framework, and set up CI/CD on AWS Amplify so releases went out with zero downtime.

If you are planning the same move, these are the parts to get right:

- **Define the functions as code.** With the Serverless Framework (or [AWS SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html), an extension of CloudFormation), functions, routes and permissions live in a file next to the code, so every environment is built the same way.
- **Automate the release.** A pipeline that deploys every change the same way is what makes zero-downtime releases routine instead of an event.
- **Move initialisation out of the handler.** Code that used to run once at server start-up now runs once per execution environment; keep it there, not inside the handler.

<!-- REVIEW(onkar): add your story about why Vkonnect moved off EC2 and what changed for the team after the move. -->

<!-- REVIEW(onkar): check that the paragraph below matches how you actually decide, and adjust it in your own words. -->

## How I decide, in one paragraph

I start with duration: if one unit of work cannot finish comfortably inside the Lambda timeout, it goes in a container. Then traffic shape: spiky or event-driven goes to Lambda. Then steady load: high and constant goes to containers. Then the team: if nobody wants to run servers, I lean serverless and accept the cold-start and concurrency work that comes with it. I write down the reason next to the choice, so the next person knows what would change it.

## Key takeaways

- Decide per workload. Most real systems mix Lambda, containers and the odd server.
- Duration and traffic shape decide most cases; check the current Lambda timeout on the quotas page.
- Cut cold starts with small bundles, initialisation outside the handler, and provisioned concurrency where needed.
- Protect databases from Lambda's scaling with reserved concurrency and queues.
- Fargate gives you containers without servers when Lambda's model does not fit.

## Further reading

- [Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) and [Understanding Lambda function scaling](https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html), AWS Lambda docs
- [The Lambda execution environment lifecycle](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html) and [Best practices](https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html), AWS Lambda docs
- [Deploy transpiled TypeScript code with .zip archives](https://docs.aws.amazon.com/lambda/latest/dg/typescript-package.html), AWS Lambda docs
- [AWS Fargate for Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html), Amazon ECS docs
