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

### Protocol diagrams (updated 2026-12-21)

Represent protocols that exchange messages among a prover, verifier, oracle, or other participants as sequence diagrams. In a two-party diagram, place the prover on the left and the verifier on the right. Preserve this left-to-right relationship when a diagram includes an oracle or other participants. Arrange participants horizontally, draw a vertical lifeline for each, and show time progressing from top to bottom. Prefix each message or local-action description with the responsible participant’s short label (for example, P for the prover or V for the verifier) instead of a sequence number. Place the text in the foreground of lines and arrows, using a background where needed so that overlap never obscures any part of the text. Use a solid lifeline with enough width and contrast to remain visible; do not use a thin dotted line. Draw each message as a directed arrow from sender to recipient and label its content. Place local actions—such as sampling randomness, checking a response, and deciding acceptance or rejection—at the responsible participant, clearly distinct from messages. Do not represent protocol exchanges with a bare bidirectional arrow or a set of cards that does not show time order. On phone screens, a vertical layout may replace the desktop view, but it must preserve order, sender, and recipient. Use the same color for an arrow shaft and its arrowhead.

### Arithmetic-circuit graph diagrams (updated 2026-12-14)

Draw arithmetic circuits as directed graphs: operation gates are nodes, and wires are directed edges that carry values. Keep computation flowing from top to bottom. Use straight lines for vertical and horizontal segments. For diagonal inputs and detours, prefer one smooth curve over a route assembled from multiple straight segments. Connect each wire's starting point to the outline of its source box or gate, and make its arrowhead meet the outline of the destination gate. Avoid wire crossings. Keep junctions, wire names, and values easy to distinguish, and balance gate, label, and equation sizes and spacing so diagrams remain legible and proportionate to the surrounding text.

Use Figure 03-4 as a reference layout. Align the input, gate column, and output on a shared centerline where possible. For a multiplication gate receiving the same value twice, draw the two input wires as left-right mirror curves. Show dependencies between successive gates with a vertical centerline wire, and constants with short horizontal wires. When the computation itself has asymmetric fan-out, do not force symmetry; balance the outer curves, whitespace, and label positions around the diagram's visual center. Never introduce wire crossings or imply that distinct values are equal merely to make the drawing symmetrical.

### Symbols and wiring in Boolean-circuit diagrams (added 2026-12-19)

Represent a Boolean circuit as a directed graph, with gates as nodes and value-carrying wires as directed edges. Arrange computation to flow from top to bottom. Draw gates with standard logic symbols rather than plain boxes. Draw AND with a flat input side and a semicircular output side, OR with a concave input edge and a pointed output, and NOT as a triangle with a small inversion bubble. A symbol may be rotated for a vertical layout, provided its input and output sides remain clear. For the symbol shapes, refer to the MIL-symbol examples in [Kyoto Sangyo University’s “Logic Circuits (1)”](https://www.cc.kyoto-su.ac.jp/~kbys/kiso/logic/logic3.html).

In a top-to-bottom circuit, wires leave a gate output vertically and enter the destination gate vertically. When two gates are horizontally offset, preserve these vertical segments at the connections and join them with one smooth curve. Ensure a curve does not cross a gate outline before its intended endpoint, and that each input wire touches the outline at only one intended point. End the arrowhead at that input position on the gate outline.

When AND and OR gates appear in the same diagram, keep their widths similar. Leave enough space for gate names and value labels. To balance the whole circuit, compare the input leads from the terminal boxes to the first gates with the output lead from the final gate to the output terminal, and keep them similar in length where practical. Consider whitespace and the placement of curves, gates, and labels as well as wire length when balancing the figure’s visual center and symmetry.

### Figure sizing and readability

- On desktop, keep text inside diagrams, charts, and circuit drawings close to body-text size (about 1×, usually 14–18 CSS px). Normally keep the figure frame close to the prose column and use 760 CSS px as a practical maximum width. Size SVGs according to their `viewBox` and label sizes; do not enlarge a figure merely to fill a wide display. Titles and other purposeful emphasis may be slightly larger than body text.
- On phones, fit figures to the viewport and preserve their aspect ratio. Reflow process flows and multi-panel layouts into vertical stacks where appropriate. If scaling would make labels hard to read, allow horizontal scrolling inside the figure’s own container; avoid page-level horizontal overflow and clipped text.
- Check Japanese and English pages on a wide desktop display and a phone viewport around 390 CSS px, reviewing label size, fit, and the scroll area.

### Mathematical notation in figures

Use a math font for equations in figures so they match the mathematical notation in the lesson text, and render variables and functions in italics. Keep prose, titles, and legends upright so readers can distinguish explanations from equations. Do not render equations in a monospaced code font. If MathJax font files are redistributed, retain their license notice (`/licenses/mathjax-full-LICENSE.txt`).

## Alternatives

A CMS offers browser-based editing but adds another operational system. A custom application gives more freedom but requires additional maintenance for documentation features.

## Consequences

Changes are reviewable as diffs. Contributors need basic Git knowledge. Translations must be reviewed together. Configure the Pages base path for each deployment; this site uses `/zk-fukuoka/`.

[Back to ADRs](./)
