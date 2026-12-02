---
title: ACID and transaction isolation levels
date: 2026-12-02
series: Architecture decisions
tags: [databases, sql]
summary: What each letter of ACID promises, and which anomalies each isolation level lets through.
draft: false
---

A transaction groups several reads and writes so the database treats them as one unit. ACID names what it promises.

## ACID

- **Atomicity**: all of the transaction happens, or none of it does. A crash halfway through leaves no partial result.
- **Consistency**: a transaction moves the database from one valid state to another, so constraints (keys, uniqueness, checks) still hold afterwards. The database enforces the constraints; your schema defines the rules.
- **Isolation**: concurrent transactions don't see each other's half-finished work. How strictly is configurable, and that is the rest of this note.
- **Durability**: once the commit returns, the data survives a crash, usually because it was written to a log on disk first.

## Anomalies

Weaker isolation lets certain surprises through:

- **Dirty read**: you read a change another transaction has not committed yet. If it rolls back, you acted on data that never existed.
- **Non-repeatable read**: you read a row twice in one transaction and get different values, because another transaction committed a change in between.
- **Phantom read**: you run the same query twice and the set of matching rows changes, because another transaction inserted or deleted rows.

## Isolation levels

The SQL standard defines four levels. Each one forbids more than the one before it.

| Level            | Dirty read | Non-repeatable read | Phantom read |
| ---------------- | ---------- | ------------------- | ------------ |
| Read uncommitted | possible   | possible            | possible     |
| Read committed   | prevented  | possible            | possible     |
| Repeatable read  | prevented  | prevented           | possible\*   |
| Serializable     | prevented  | prevented           | prevented    |

\* The standard allows phantoms at this level, but real databases differ. Check how yours behaves before relying on it.

Serializable means the outcome is the same as if the transactions had run one after another. It is the safest level and the most expensive: expect more locking, or more transactions aborted with a serialization error that your code must retry.

## Pick one deliberately

- Most databases default to read committed or repeatable read. Look up your database's default instead of assuming it.
- Anomalies the standard does not list still exist. Two transactions that each read, then update based on what they read, can lose an update or cause write skew even under repeatable read. Fix these with row locks (`SELECT ... FOR UPDATE`), atomic updates, or serializable isolation.
- Whatever level you choose, keep transactions short. Long ones hold locks and snapshots, and block everyone else.
