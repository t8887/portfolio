---
title: Clean code that survives code review
date: 2026-12-02
series: Craft
tags: [craft, code-review, typescript]
summary: Naming, small functions and early returns, validation at the boundary with Joi, error handling, SOLID in TypeScript with short examples, and a checklist to review against.
draft: false
---

**TL;DR.** Code survives review when a reader can tell what it does, what it accepts and what happens when it fails, without asking the author. That comes from a few habits: names that say what a thing is, small functions with early returns, validation at the edge of the system, errors that carry context, and the parts of SOLID that keep TypeScript code easy to change. Then review against a short checklist, so feedback is about the code and not about taste.

I have been on both sides of review. On UTEC by UltraTech I led 8 senior engineers and ran code reviews for the team, and new joiners got to production in their first sprint. That is easiest when the conventions are visible in the code itself. These are the ones this note covers.

<!-- REVIEW(onkar): add your story about how you ran code reviews for the UTEC team and helped new joiners ship in their first sprint. -->

## Names that say what a thing is

A name should answer "what is this?" without the reader opening the function.

```ts
// Before
const d = await get(u);
if (d.s === 1) { … }

// After
const subscription = await getSubscription(userId);
if (subscription.status === "active") { … }
```

A few rules cover most cases:

- **Variables are nouns, functions are verbs:** `invoice`, `createInvoice`.
- **Booleans read as a question:** `isPaid`, `hasAccess`, `canRetry`.
- **Units go in the name when the type cannot say it:** `timeoutMs`, `sizeBytes`.
- **No magic values.** A string union or a named constant explains itself; `status === 1` does not.

```ts
type SubscriptionStatus = "trial" | "active" | "past_due" | "cancelled";
```

TypeScript's [union types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types) turn a convention into something the compiler checks.

## Small functions and early returns

Deep nesting makes a reader hold every condition in their head at once. Return early for the cases that stop the work, and the main path reads top to bottom.

```ts
// Before
function shipOrder(order: Order) {
  if (order) {
    if (order.status === "paid") {
      if (order.items.length > 0) {
        return dispatch(order);
      } else {
        throw new Error("Empty order");
      }
    }
  }
}

// After
function shipOrder(order: Order) {
  if (order.status !== "paid") throw new OrderNotPaidError(order.id);
  if (order.items.length === 0) throw new EmptyOrderError(order.id);
  return dispatch(order);
}
```

A function should do one thing at one level of detail. If you need "and" to describe it ("validates the order and sends the email"), it is two functions. Short functions also give you names for the steps, which is documentation that cannot go out of date.

## Validation at the boundary

Data from outside (a request body, a query string, a webhook, a message from a queue) is untrusted until it is validated. Validate it once, at the edge, and let the code inside trust its types.

On UTEC we used [Joi](https://joi.dev/api/) as a validation layer on the API, as part of hardening it against VAPT findings. A schema describes what is allowed; everything else is rejected.

```ts
import Joi from "joi";

interface CreateProjectInput {
  name: string;
  companyId: number;
  tags: string[];
}

const createProjectSchema = Joi.object<CreateProjectInput>({
  name: Joi.string().trim().min(1).max(120).required(),
  companyId: Joi.number().integer().positive().required(),
  tags: Joi.array().items(Joi.string().max(30)).max(10).default([]),
});

export function parseCreateProject(body: unknown): CreateProjectInput {
  const { error, value } = createProjectSchema.validate(body, {
    abortEarly: false, // report every problem, not just the first
    stripUnknown: true, // drop fields the schema does not know
  });
  if (error) throw new ValidationError(error.details.map((detail) => detail.message));
  return value;
}
```

`validate()` returns `error` and `value`. With `abortEarly: false` the client gets every problem in one response, and `stripUnknown` removes fields nobody asked for, so they never reach the database. Validation at the boundary does not replace parameterised queries and output encoding, but it narrows what can get through.

## Error handling that helps the next person

An error is a message to whoever reads the log at the worst possible time. Make it useful.

- **Throw specific errors** that say what failed and for which record: `new OrderNotPaidError(order.id)` beats `new Error("bad order")`.
- **Keep the cause.** When you wrap a lower-level error, pass it as [`cause`](https://nodejs.org/api/errors.html#errorcause), so the original stack trace is not lost.
- **Handle errors where you can do something about them.** Everywhere else, let them propagate to one place that logs them and returns a safe response.
- **Never swallow an error silently.** An empty `catch {}` turns a loud failure into a quiet wrong result.

```ts
class PaymentFailedError extends Error {
  constructor(
    readonly orderId: string,
    options?: { cause?: unknown },
  ) {
    super(`Payment failed for order ${orderId}`, options);
    this.name = "PaymentFailedError";
  }
}

try {
  await gateway.charge(order);
} catch (error) {
  throw new PaymentFailedError(order.id, { cause: error });
}
```

## SOLID in TypeScript, briefly

SOLID is five principles. Here is what each looks like in everyday TypeScript backend code:

**Single responsibility.** One module, one reason to change. A handler that parses the request, runs business rules, writes SQL and formats the response changes for four reasons. Split it into the boundary (parse and respond), a service (rules) and a repository (data).

**Open/closed.** Add behaviour by adding code, not by editing a growing `switch`.

```ts
interface Notifier {
  send(userId: string, message: string): Promise<void>;
}

const notifiers: Record<"email" | "sms", Notifier> = { email: emailNotifier, sms: smsNotifier };
// A new channel is a new entry, not a new branch in every function that sends.
```

**Liskov substitution.** Anything that implements `Notifier` must behave like one. An implementation that throws "not supported" for half the calls breaks the promise the interface makes.

**Interface segregation.** Depend on the small interface you need, not the large one that exists.

```ts
interface ReadsProjects {
  findById(id: number): Promise<Project | null>;
}

// The report only reads, so it asks for a reader, not the whole repository.
function buildReport(projects: ReadsProjects, id: number) { … }
```

**Dependency inversion.** Business logic depends on interfaces; the concrete database, queue or HTTP client is passed in. That is also what makes it testable without a real database.

```ts
class ProjectService {
  constructor(private readonly projects: ReadsProjects) {}
}
```

Use these as questions, not rules. A twenty-line script does not need three interfaces.

## The review checklist

Review against the same list every time, so feedback is consistent and nobody has to guess what the reviewer cares about:

1. **Does it do what the ticket says?** And only that? Unrelated changes go in their own pull request.
2. **Is input validated at the boundary?** What happens with a missing field, a wrong type, a huge value?
3. **What happens when it fails?** Are errors specific, with context, and handled in the right place?
4. **Can I understand it without the author?** Names, function size, nesting.
5. **Is it tested?** A bug fix brings the test that would have caught it.
6. **Is it safe to release?** Migrations backwards compatible, config present in every environment, nothing that needs a manual step.
7. **Will on-call understand it at 3 a.m.?** Logs and errors say what happened and to which record.

Automate what a machine can check. On UTEC, Postman contract tests in the pipeline caught regressions before release, so a reviewer does not have to check every response shape by hand.

And on the human side: comment on the code, not the person; ask a question before you make a demand; and approve when it is good enough, not when it is how you would have written it.

<!-- REVIEW(onkar): add your story about a review comment or habit that changed how your team wrote code. -->

## Key takeaways

- Names say what a thing is; booleans read as questions; units live in the name.
- Return early, keep functions to one job, and let the main path read top to bottom.
- Validate untrusted input once at the boundary (Joi with `abortEarly: false` and `stripUnknown`).
- Throw specific errors, keep the `cause`, and never swallow a failure.
- Review against a written checklist so feedback is about the code, not taste.

## Further reading

- [Joi API reference](https://joi.dev/api/), Joi docs
- [Everyday types: union types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types) and [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html), TypeScript Handbook
- [Errors: `error.cause`](https://nodejs.org/api/errors.html#errorcause), Node.js API
