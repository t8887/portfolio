## Context

Olay, a Procter & Gamble brand, was moving its e-commerce catalog from BigCommerce to Shopify. I built the migration pipeline at LTIMindtree between May 2025 and March 2026.

## Problem

A catalog migration is only done when nothing is lost. Every product record had to arrive in Shopify complete and correct.

## What I built

- **An Azure Functions pipeline** written in Node.js that reads from BigCommerce (REST v2 and v3) and writes to Shopify (GraphQL).
- **Cursor pagination** to read the catalog page by page.
- **Batching and controlled parallelism**, to move the catalog quickly.
- **A data-mapping layer** between the two platforms' data models.
- **Post-migration reconciliation** that checks what landed in Shopify against the source.

## Results

- **100%** data consistency at cutover, confirmed by reconciliation.
- TODO(onkar): add catalog size (products or variants moved), if you can share it.
