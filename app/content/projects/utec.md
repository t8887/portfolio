## Context

UTEC by UltraTech is a construction-management SaaS used by 6M+ people. I worked on it at iProgrammer Solutions from December 2021 to September 2024 and led 8 senior engineers, with technical direction inside a 110-member programme. I scoped work directly with UltraTech stakeholders.

## Problem

Three things had to get better as the platform grew:

- **Search.** Queries ran against MySQL and MongoDB, so the primary databases carried read load.
- **Releases.** Deployments needed to be faster and safer.
- **Security.** The API had VAPT findings to fix.

## What I built

- **Search on OpenSearch.** Moved search off MySQL and MongoDB, added Redis caching and pushed filtering into the database. Migrate, sync and re-index scripts, plus a change-watching Lambda, keep OpenSearch current.
- **Event-driven workflows** on AWS Lambda, DynamoDB, SQS, SNS and EventBridge. TODO(onkar): which workflows ran on these, in a sentence each.
- **Faster, safer releases.** Nested CloudFormation stacks, a leaner CI/CD pipeline, smaller Lambda packages and Postman contract tests that catch regressions before release.
- **Security hardening.** Fixed the API against the VAPT findings, with Joi schema validation.
- **Leading the team.** Ran code reviews and got new joiners to production in their first sprint.

## Results

- **6M+** users on the platform
- **40%** faster deployments
- **8** senior engineers led
- Queries got faster and the primary databases stopped carrying read load. TODO(onkar): add query-latency numbers if you have them.
