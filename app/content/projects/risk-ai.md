## Context

EY Risk.ai is an internal audit AI platform built on agents. I worked on it at LTIMindtree between May 2025 and March 2026, using React, TypeScript and Node.js. TODO(onkar): one line on what the agents do for auditors.

## Problem

The audit agents ran on GPT-4 and had to move to GPT-5.1 without breaking any existing workflow.

## What I built

- **Prompt infrastructure.** Rebuilt it around a clear prompt architecture.
- **Structured output contracts.** Each agent's output follows a defined structure.
- **Repeatable prompt regression tests** that run on real audit cases.
- **The migration.** Moved the audit agents from GPT-4 to GPT-5.1, guarded by those tests.

## Results

- **0** regressions after the move to GPT-5.1. No workflow broke.
- TODO(onkar): add any measurable gain from GPT-5.1, if you have one.
