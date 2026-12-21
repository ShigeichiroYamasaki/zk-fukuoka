# ADR-0008 · Concise, Definition-First Prose in Lesson Materials

- Date: 2026-12-12
- Last updated: 2026-12-21
- Status: proposed and reflected on the site; community ratification pending

## Context

Lesson materials can introduce technical terms before explaining them or combine several points in one sentence. Readers need a consistent writing approach that makes definitions and explanations easy to follow.

## Decision

In lesson prose, define a technical term briefly before using it to develop an explanation. After the definition, state its key properties, purpose, and relation to other concepts. Then give an example or equation.

Each sentence should make one point. Split long sentences and use concise declarative prose. Avoid unnecessary repetition. Do not omit mathematical conditions, scope, exceptions, or security caveats. Brevity must not reduce logical or technical accuracy.

Do not leave logical relations between sentences and paragraphs for readers to infer when a connective can make them clear. Choose connectives that match the relation, such as cause or consequence, contrast or qualification, sequence or addition, and examples. Do not add connectives mechanically. Check that each connective accurately describes the relation in the text.

Explanations in figures and tables should use terms consistently with the prose. Japanese and English versions need not use matching sentence structures, but they must preserve the same definitions, properties, purposes, and logical relationships.

Use emphasis syntax that the site renderer parses correctly. If `**...**` remains visible next to Japanese text, use `<strong>...</strong>` instead. Keep mathematics outside HTML tags so the site's math syntax remains active. After editing, inspect the rendered page and confirm that emphasis delimiters do not appear as text.

## Alternatives

Term explanations could live only in a glossary. This would shorten lesson pages, but readers would have to navigate away. Define terms in the lesson at first use as well.

## Consequences

The order of definition and explanation, as well as the logical relations between sentences and paragraphs, becomes clearer. Editors should review first uses of terms, sentence length, connective choices, correspondence with figures and tables, and rendered emphasis.

## Review conditions

Review this decision if classroom use or community review shows that the approach impedes understanding or conflicts with accurate explanations.

[Back to ADRs](./)
