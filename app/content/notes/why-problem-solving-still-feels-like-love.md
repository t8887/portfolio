---
title: Why problem solving still feels like love
date: 2026-12-02
series: Career & life
tags: [career, craft]
summary: An essay on the pull of a hard problem, the joy of learning, and why careful craftsmanship is the part of engineering that has never got old for me.
draft: false
---

**TL;DR.** For me, coding and problem solving is love. Not in a sentimental way, but in the plain sense that I keep choosing it, even when it is hard, and that it gives back more than it takes. Three things keep it alive: the pull of a problem that does not give way at first, the constant learning the work demands, and the quiet satisfaction of craftsmanship, of leaving something fast, safe and cheaper to run than you found it.

## The pull of a hard problem

There is a specific moment I keep coming back to. A system is slow, or fragile, or expensive, and nobody quite knows why. The first explanation is wrong. So is the second. You add a log line, read a query plan, draw the flow on paper. Hours disappear. And then, sometimes late, the problem gives way, and the whole thing suddenly makes sense.

That moment has not faded since I started. If anything it has grown, because the problems have grown. In 2021 I was building a telemedicine app as a MERN developer. Since then I have worked on search for a construction platform used by 6M+ people, a catalog migration for P&G that had to keep every record, and AI agents that EY's internal auditors use. The feeling is the same; the stakes are bigger.

<!-- REVIEW(onkar): add your story about one specific problem that took hours or days and finally gave way, in your own words. -->

What draws me in is not difficulty for its own sake. It is that a hard problem is honest. The system does exactly what the code tells it to. If it behaves badly, there is a reason, and the reason can be found. Very few things in life offer that promise.

## Learning never stops, and that is the point

Software does not let you stand still. The tools change, the platforms change, and the problems move up a level every few years. Some people find that tiring. I find it is a large part of what keeps the work fresh.

Moving EY's audit agents from GPT-4 to GPT-5.1 without breaking a workflow meant learning how to treat prompts like code: structured output contracts, repeatable tests on real audit cases, and a migration that ended with zero regressions. A few years earlier, none of those words would have been in my job. That is what I like about this field: the next interesting problem usually needs something you do not know yet.

Learning also changes how you see old problems. Once you understand how the event loop really works, a whole class of "random" latency spikes stops being random. Once you have used a search engine for search, you notice every database that is quietly doing a search engine's job.

## Craftsmanship is the quiet part

The pull of a hard problem is the exciting part. Craftsmanship is the quiet part, and I have come to love it just as much.

It is the work after the work: the name that makes a function obvious, the validation that stops bad input at the door, the test that guards a fix, the alarm that wakes the right person, the release that is boring because the pipeline makes it boring. Nobody applauds these things. They are the difference between software that merely works and software people can trust.

The work I enjoy most is the same every time: take something slow, fragile or expensive, and leave it fast, safe and cheaper to run. A deploy that got 40% faster, a migration with 100% data consistency, an AI migration with zero regressions. Each of those is a hard problem and a piece of craft at once.

## Why it lasts

Plenty of things are exciting at first and then fade. Problem solving has lasted for me because it renews itself. Every solved problem teaches something, and what it teaches opens a harder, more interesting problem. The craft is never finished, so there is always a next thing to do a little better.

And it is not a solitary love. The best moments are often shared: explaining a fix to a teammate and watching it click, or seeing someone I mentored ship to production in their first sprint. Problem solving is better when it is passed on.

<!-- REVIEW(onkar): add your story about a moment of teaching or mentoring that made a problem feel shared. -->

That is why, when people ask what I am looking for next, the honest answer is simple: more problems worth loving, with a team that cares about the craft.

## Key takeaways

- A hard problem is honest: there is always a reason, and it can be found.
- Constant learning is not a cost of the job; it keeps the work alive.
- Craftsmanship is the quiet half of engineering, and it is what makes software trustworthy.
- The best problem solving is shared and passed on.

## Further reading

- [The Node.js event loop, drawn step by step](/notes/node-event-loop), one of the problems this essay mentions, explained
- [Making a slow database fast](/notes/making-a-slow-database-fast), on turning a slow system into a fast one
