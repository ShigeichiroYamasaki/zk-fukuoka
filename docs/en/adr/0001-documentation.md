# ADR-0001 · Bilingual documentation on VitePress

- Date: 2026-09-24
- Status: implemented for the site; community ratification pending

## Context

We need an approachable home page and maintainable learning materials, whitepaper, and decision records, with Japanese and English navigation.

## Decision

Use Markdown and VitePress in one GitHub repository. Publish static output to GitHub Pages via Actions. Japanese lives at the root; English lives under `/en/`. Language tabs preserve the current document.

### Checking for duplicate figures and tables in lessons

When adding or replacing a figure or table, check figures and tables together on each generated Japanese and English page. The caption audit (`scripts/check-course-captions.py`) reports same-page figure–table pairs with matching caption text for review, listing both numbers. It ignores the figure or table label and number and normalizes character width and whitespace.

When a figure and a table have matching captions, keep the table by default. If the figure shows a process flow, keep the figure and remove the table. This includes sequence diagrams that show the order of protocol messages. Carry any explanation unique to the removed item into the retained figure or table, or into the surrounding text. Treat anchors kept for old links separately from displayed figures and tables.

## Alternatives

A CMS offers browser-based editing but adds another operational system. A custom application gives more freedom but requires additional maintenance for documentation features.

## Consequences

Changes are reviewable as diffs. Contributors need basic Git knowledge. Translations must be reviewed together. Configure the Pages base path for each deployment; this site uses `/zk-fukuoka/`.

[Back to ADRs](./)
