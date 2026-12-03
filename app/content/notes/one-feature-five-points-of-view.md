---
title: One feature, five points of view
date: 2026-12-02
series: Craft
tags: [craft, process, teamwork]
summary: Follow one ordinary feature from discovery to operation, and see what the client, product manager, developer, QA, on-call engineer and CEO each need at every stage.
draft: false
---

**TL;DR.** Every feature is seen by more people than the ones who build it. The client sees a promise, the product manager a scope, the developer a design, QA a set of risks, the on-call engineer a new way for things to break, and the CEO a bet. Each of them needs something different at each stage, from discovery to operation. Developers who know what the others need write better tickets, better code and better release notes, and get fewer surprises at the end.

The title says five points of view, and there are six roles below. That is the point: there is always one more person affected by a feature than the team remembers.

The example is generic on purpose: **a customer can export their invoices as a CSV file**. It is small enough to follow and real enough to have every problem a feature has. It is not a story from any employer.

## The stages and the people

A feature moves through six stages: discovery, design, build, test, release and operate. Here is what each role needs at each one.

| Stage     | Client                        | Product manager                   | Developer                                  | QA                                     | On-call engineer                         | CEO                                 |
| --------- | ----------------------------- | --------------------------------- | ------------------------------------------ | -------------------------------------- | ---------------------------------------- | ----------------------------------- |
| Discovery | Be heard; the real problem    | Who needs it, how much, why now   | Access to the users' real problem          | Early sight of the edge cases          | To be asked about operational impact     | Why this, instead of something else |
| Design    | A clear promise of what is in | A scope that fits the date        | Room to choose the right design            | Testable acceptance criteria           | Limits, timeouts, failure behaviour      | Cost and risk, in a sentence        |
| Build     | Progress they can see         | Early warning if scope moves      | Focus, and fast answers to questions       | Builds to test as early as possible    | Logs, metrics and alarms in the code     | Nothing, unless the bet changes     |
| Test      | A preview, if it helps        | Confidence it matches the scope   | Bugs reported with steps to reproduce      | Time and data to test properly         | A dry run of the runbook                 | Nothing                             |
| Release   | Notice, and how to use it     | A launch plan and a rollback plan | A safe, automated deploy                   | A smoke test in production             | To know it is going out, and how to undo | To know it shipped                  |
| Operate   | It works, every time          | Usage numbers                     | Feedback, and time to fix what was learned | Bugs from production fed back to tests | Clear alerts, a runbook, quiet nights    | Whether the bet paid off            |

The rest of this note walks through the stages with the CSV export.

## Discovery: what problem are we solving?

The client asks for "export to CSV". The product manager's job is to find out why. Perhaps the accountant re-types invoices into another system every month. That changes the feature: the columns must match what the accountant's system imports, the dates must be in a format it reads, and "every month" means the file is mostly the last month's invoices.

**The developer's part** is to ask the questions only a developer knows to ask. How many invoices can one customer have? Ten, or a hundred thousand? The answer decides whether this is a button that downloads a file or a background job that emails a link.

I have scoped work directly with client stakeholders, on UTEC by UltraTech. That is the stage where the cheapest fixes happen: a question asked in discovery costs a sentence; the same question asked after release costs a rewrite.

<!-- REVIEW(onkar): add your story about scoping work directly with UltraTech stakeholders, and what a good discovery conversation looked like. -->

## Design: what exactly is in?

The output of design is a short document everyone can read. For the export:

- columns, order, date and number formats, encoding;
- the limit: up to 10,000 rows download straight away, more go to a background job;
- what happens on failure: the user sees a message and can retry, and nothing half-written is sent;
- who can export: only users allowed to see invoices.

**QA** turns that into acceptance criteria: an empty export, one invoice, exactly 10,000, 10,001, a customer name with a comma in it, a user without permission.

**The on-call engineer** asks what happens if the background job fails at night. Is there an alarm? Can the job be re-run safely, without sending the email twice?

**The CEO** needs one sentence: small feature, small risk, saves the client's finance team time each month.

## Build: small steps, visible progress

The developer builds in slices that can be shown: the query and the CSV first, behind a feature flag; then the permission check; then the background path for large exports.

What makes this stage go well is the same for every role:

- **QA gets builds early**, not a finished feature on the last day.
- **The product manager hears early if scope moves**, for example if the accountant's system needs a column nobody has.
- **On-call gets observability in the code**, not added after an incident: a log line per export with customer, row count and duration, and a metric for failures.

```ts
logger.info("invoice_export_completed", {
  customerId,
  rows: invoices.length,
  durationMs: Date.now() - startedAt,
  mode: invoices.length > MAX_INLINE_ROWS ? "background" : "inline",
});
```

## Test: prove it, including the ugly cases

QA's question is not "does it work?" but "how does it break?". The comma in the customer name breaks a naive CSV writer. The 10,001st row tests the switch to the background path. A user without permission must get a clear "no", not an empty file.

The developer's part is to make bugs easy to report and fix: test data that can be recreated, logs that show what happened, and a fix that comes with the test that would have caught it.

## Release: boring on purpose

A good release is uneventful:

- the deploy is automated and the same as every other deploy;
- the feature flag goes on for one client first;
- QA runs a smoke test in production;
- the on-call engineer knows it is going out, and how to switch it off;
- the client is told it is there, and how to use it.

On Vkonnect Health I set up CI/CD with zero-downtime releases. The value of that kind of pipeline shows up here: release is a routine step, not an event that needs everyone in a room.

## Operate: the feature's longest stage

A feature spends almost all its life in production. The product manager wants to know if anyone uses it. The on-call engineer wants alerts that mean something: an alarm when export failures rise, not one per failed export. The developer wants the feedback: the client exports every month on the first working day, so the background queue fills up at the same time every month.

That last fact goes back into the next design. Operation is also discovery for the next version.

## Lessons

- **Ask the volume question in discovery.** "How many?" changes the design more than any other question.
- **Write acceptance criteria with QA, not for QA.** The edge cases are cheapest to find before the code exists.
- **Put observability in the definition of done.** If on-call cannot see it, it is not finished.
- **Make release boring.** Feature flags, the same automated pipeline, a smoke test and a rollback plan.
- **Explain cost and risk in one sentence** for people who are not in the details. The CEO does not need the design, only whether the bet still makes sense.
- **Treat production as the next discovery.** How people actually use the feature is the best input for what comes next.

<!-- REVIEW(onkar): add your story about a habit you used when leading the 8 engineers on UTEC that kept every stakeholder in view. -->

## Key takeaways

- A feature has more stakeholders than builders: client, PM, developer, QA, on-call and leadership.
- Each one needs something different at each stage; the table above is a checklist.
- Volume, permissions and failure behaviour belong in discovery and design, not in the bug tracker.
- Observability and a safe, automated release are part of the feature, not extras.
- Production feedback is the start of the next version.

## Further reading

- [Operational Excellence Pillar](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/welcome.html), AWS Well-Architected Framework
- [Using Amazon CloudWatch alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html), Amazon CloudWatch docs
