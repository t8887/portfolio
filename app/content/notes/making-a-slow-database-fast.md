---
title: Making a slow database fast
date: 2026-12-02
series: Architecture decisions
tags: [databases, performance, mysql, mongodb, redis, opensearch]
summary: "Measure first, then fix in order: indexes, filtering in the database, N+1 queries, cursor pagination, a cache with a TTL, and finally a search engine for read-heavy search. And how to tell when each step has stopped helping."
draft: false
---

**TL;DR.** Don't guess. Turn on the slow query log, read the query plan, and fix the cheapest thing first: the right index, then filtering inside the database instead of in application code, then N+1 queries and offset pagination. Only then add a cache, with a TTL and a plan for invalidation. If search is what is hurting, move it to a search engine so the primary database stops carrying that read load. Each step has a point where it stops paying off, and knowing that point is half the skill.

On UTEC by UltraTech, a construction platform used by 6M+ people, we moved search from MySQL and MongoDB to OpenSearch, added Redis caching and pushed filtering into the database. Queries got faster and the primary databases stopped carrying the read load. This note puts those changes in the order I would try them, together with the steps around them.

<!-- REVIEW(onkar): add your story about what the slow screens or queries were on UTEC before the change, in your own words. -->

![A request path. The app first asks Redis; on a hit it returns. On a miss it queries the primary database (MySQL or MongoDB) and writes the result back to Redis with a TTL. Search requests go to OpenSearch instead. A sync step copies changes from the primary database into OpenSearch.](/notes/making-a-slow-database-fast/request-path.svg "Figure 1. Where each fix sits on the request path: cache first, primary database on a miss, and search served by OpenSearch, kept in sync with the source data.")

## 1. Measure before you touch anything

The fix depends on the cause, and the cause is rarely the query you suspect.

**Find the slow queries.** MySQL's [slow query log](https://dev.mysql.com/doc/refman/8.4/en/slow-query-log.html) is disabled by default; switch it on. It logs statements that take longer than `long_query_time`, whose default is 10 seconds. That is far too high for a web request, so lower it. The `log_queries_not_using_indexes` variable also logs queries that do not use an index.

**Read the plan.** [`EXPLAIN`](https://dev.mysql.com/doc/refman/8.4/en/explain-output.html) shows how MySQL intends to run a query. Three columns tell you most of the story: `type` (`ALL` means a full table scan), `key` (the index MySQL actually chose) and `rows` (how many rows it believes it must examine). [`EXPLAIN ANALYZE`](https://dev.mysql.com/doc/refman/8.4/en/explain.html) goes further: it runs the statement and reports actual time and rows for each step.

```sql
EXPLAIN ANALYZE
SELECT id, name, status
FROM projects
WHERE company_id = 42 AND status = 'active'
ORDER BY updated_at DESC
LIMIT 20;
```

MongoDB has the same tool. Run [`explain("executionStats")`](https://www.mongodb.com/docs/manual/reference/explain-results/) and look for `COLLSCAN` (a collection scan) versus `IXSCAN` (an index scan), then compare `totalDocsExamined` with `nReturned`. Examining 200,000 documents to return 20 is the signal.

**Write the number down.** Before any change, record the p95 latency of the endpoint and the plan of its main query. Without a baseline you cannot tell whether a fix worked.

## 2. Indexes and query paths

A common cause of a slow query is a missing index, or an index the query cannot use.

A composite index works from the left. MySQL's docs on [multiple-column indexes](https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html) say any leftmost prefix of the index can be used for lookups, and if the columns do not form a leftmost prefix, MySQL cannot use the index for lookups. An index on `(company_id, status, updated_at)` serves the query above. One on `(status, updated_at)` does not serve a query that filters only on `company_id`.

MongoDB gives the same advice as the [ESR guideline](https://www.mongodb.com/docs/manual/tutorial/equality-sort-range-guideline/): put fields you match exactly (Equality) first, then fields you Sort on, then Range filters.

```ts
// MongoDB: equality on companyId and status, sort on updatedAt
await db.collection("projects").createIndex({ companyId: 1, status: 1, updatedAt: -1 });
```

Indexes are not free. Every write updates them, and each one takes memory. Add the index the plan asks for, not one per column.

## 3. Filter in the database, not in application code

Sometimes the most expensive line in a slow endpoint is in the application, not the database:

```ts
// Slow: fetches every row for the company, then filters in Node
const all = await repo.findByCompany(companyId);
const active = all.filter((p) => p.status === "active").slice(0, 20);
```

The database had an index that could have answered this directly. Instead it sent every row over the network, and Node spent CPU throwing most of them away. Push the filter, the sort and the limit into the query:

```ts
const active = await repo.find({
  where: { companyId, status: "active" },
  orderBy: { updatedAt: "desc" },
  take: 20,
});
```

This was one of the changes on UTEC: pushing filtering into the database instead of doing it after the fetch.

## 4. N+1 queries

An N+1 is one query for a list, then one more query per item:

```ts
const projects = await repo.findProjects(companyId); // 1 query
for (const project of projects) {
  project.owner = await repo.findUser(project.ownerId); // N more queries
}
```

Each query is fast, so nothing shows up in the slow query log. The endpoint is still slow, because 50 round trips add up. Fetch the related rows in one query and join them in memory:

```ts
const projects = await repo.findProjects(companyId);
const owners = await repo.findUsersByIds([...new Set(projects.map((p) => p.ownerId))]);
const byId = new Map(owners.map((u) => [u.id, u]));
const withOwners = projects.map((p) => ({ ...p, owner: byId.get(p.ownerId) }));
```

Or use a JOIN or `$lookup` if the database can do it well. Count queries per request in your logs; that is the only reliable way to catch these.

## 5. Cursor pagination instead of offset

`LIMIT 20 OFFSET 100000` looks cheap, but the database must still walk past the skipped rows before returning the page. MongoDB's docs say it plainly for [`skip()`](https://www.mongodb.com/docs/manual/reference/method/cursor.skip/): it "requires the server to scan from the beginning of the input results set", and "as the offset increases, skip() will become slower". They recommend range queries instead.

Cursor pagination remembers where the last page ended and asks for rows after it:

```ts
interface Cursor {
  updatedAt: string;
  id: number;
}

async function nextPage(companyId: number, after?: Cursor) {
  return db.query(
    `SELECT id, name, updated_at FROM projects
     WHERE company_id = ?
       AND (? IS NULL OR (updated_at, id) < (?, ?))
     ORDER BY updated_at DESC, id DESC
     LIMIT 20`,
    [companyId, after?.updatedAt ?? null, after?.updatedAt ?? null, after?.id ?? null],
  );
}
```

The cost of every page stays the same, because the index takes the query straight to the right place. The `id` tie-breaker keeps the order stable when two rows share a timestamp. The trade-off is that you lose "jump to page 37", which most feeds and infinite lists do not need.

I relied on cursor pagination on the P&G (Olay) migration, where the pipeline read the BigCommerce catalog page by page before writing it to Shopify. It finished with 100% data consistency at cutover.

## 6. Cache-aside with a TTL, and a plan for invalidation

If the same expensive read happens again and again and the data changes rarely, cache it. The usual pattern is cache-aside, which AWS's [caching strategies guide](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html) calls lazy loading: read the cache; on a miss, read the database and write the result into the cache.

```ts
import { createClient } from "redis";

const redis = createClient({ url: process.env.REDIS_URL });
await redis.connect();

async function getProjectSummary(id: number): Promise<ProjectSummary> {
  const key = `project:summary:${id}`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached) as ProjectSummary;

  const summary = await loadProjectSummaryFromDb(id);
  await redis.set(key, JSON.stringify(summary), { EX: 300 }); // expire after 5 minutes
  return summary;
}

async function updateProject(id: number, changes: ProjectChanges) {
  await saveProject(id, changes);
  await redis.del(`project:summary:${id}`); // invalidate on write
}
```

Two rules keep a cache honest:

- **Always set a TTL.** The [Redis `SET` command](https://redis.io/docs/latest/commands/set/) takes an `EX` option in seconds. The AWS guide notes that adding a TTL to each write limits how stale data can get, but does not guarantee it is never stale.
- **Decide how a value is invalidated before you add the cache.** Deleting the key on write, as above, is the simplest way. If you cannot name what invalidates a key, the cache will eventually serve wrong data.

Redis caching was part of the UTEC work too.

## 7. Move search to a search engine

Some read load does not belong in the primary database at all. Free-text search, filters across many fields and relevance ranking are exactly what a search engine is built for, and running them on MySQL or MongoDB competes with every write.

[OpenSearch](https://docs.opensearch.org/latest/) is a search engine for this kind of query. You index copies of your records into it, and search requests go there instead of to the primary database.

The hard part is keeping the copy current. On UTEC we did it in two pieces:

- **migrate, sync and re-index scripts** to load the index and rebuild it when the mapping changes;
- **a change-watching Lambda** that keeps OpenSearch in sync with MySQL and MongoDB.

Once search moved, the primary databases stopped carrying that read load. For loading many documents at once, OpenSearch has a [bulk API](https://docs.opensearch.org/latest/api-reference/document-apis/bulk/) that indexes many documents in one request.

<!-- REVIEW(onkar): add your story about how the change-watching Lambda was triggered and how you checked the index stayed in sync. -->

## When each step stops helping

- **Indexes** stop helping when the plan already uses the right one and `rows` is close to what you return. More indexes then only slow down writes.
- **Filtering in the database** is done when the query returns exactly the rows the page shows.
- **Fixing N+1** stops when a request makes a small, fixed number of queries whatever the list size.
- **Cursor pagination** has done its job when deep pages cost the same as the first.
- **A cache** stops helping when the hit rate is low (the data changes too often, or every key is different), or when invalidation becomes harder than the query you were saving.
- **A search engine** is worth its running cost and sync logic only when search is a real share of the load, or the search features matter. For an exact match on an indexed column, the primary database is fine.

If you reach the end of the list and the database is still the bottleneck, the problem is capacity or data model, and that is a different note.

## Key takeaways

- Measure first: the slow query log, `EXPLAIN ANALYZE` and `explain("executionStats")` tell you where the time goes.
- Design composite indexes around the query: leftmost prefix in MySQL, Equality–Sort–Range in MongoDB.
- Filter, sort and limit in the database, and count queries per request to catch N+1.
- Use cursor pagination for deep lists; offset gets slower with every page.
- Cache with a TTL and a clear invalidation rule, and move heavy search to a search engine kept in sync.

## Further reading

- [The Slow Query Log](https://dev.mysql.com/doc/refman/8.4/en/slow-query-log.html), [EXPLAIN output](https://dev.mysql.com/doc/refman/8.4/en/explain-output.html) and [Multiple-column indexes](https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html), MySQL 8.4 manual
- [Explain results](https://www.mongodb.com/docs/manual/reference/explain-results/), [The ESR guideline](https://www.mongodb.com/docs/manual/tutorial/equality-sort-range-guideline/) and [`cursor.skip()`](https://www.mongodb.com/docs/manual/reference/method/cursor.skip/), MongoDB manual
- [Caching strategies](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html), Amazon ElastiCache docs
- [`SET`](https://redis.io/docs/latest/commands/set/), Redis docs
- [Bulk API](https://docs.opensearch.org/latest/api-reference/document-apis/bulk/), OpenSearch docs
