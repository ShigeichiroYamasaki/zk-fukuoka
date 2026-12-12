# ADR-0007 · An education-first community combining practice and research

- Date: 2026-12-11
- Status: proposed

## Context

The ZK Fukuoka whitepaper sets engineer education as the community's primary purpose and describes practical work and research as two dimensions of that educational mission. This ADR records the principle so it can guide community operations and learning materials.

## Decision

We propose making education the community's primary purpose: develop engineers who can apply zero-knowledge proof technology to real-world problems, not only learn it as theory.

Practical work uses exercises, small implementations, and application examples to examine design choices and technical limitations. Research activities read papers and specifications and examine the security foundations, performance tradeoffs, and new directions of proof systems. Practice and research are not separate goals parallel to education; they support it by bringing findings and open questions back into lectures and learning materials.

Publish the syllabus, lecture materials, exercises, prerequisite tutorials, basic operation manuals, and practical application examples in Japanese and English on GitHub and GitHub Pages. Make them available for participants and other readers to consult, review, and improve. Treat implementations in the materials as educational examples and distinguish them from production systems.

## Alternatives

- Focus on research reading groups: this follows new work closely but may provide too little practice applying ideas to implementations and real problems.
- Focus only on implementation: this offers hands-on experience but can leave less room to examine security foundations and the reasons for choosing one approach over another.
- Share materials only within the community: this limits external review and reuse by other learners.

## Consequences

The community needs to create and maintain lectures, exercises, and applied examples; review Japanese and English content; and review contributions. When incorporating research or implementations, materials should explain their evidence and limitations. More published material increases maintenance work, so scope and update frequency need review.

## Review conditions

Revisit this proposal if learner feedback or community activities show that the educational purpose, the role of practice and research, or the publication approach no longer fits. If the community ratifies it, update this ADR's status.

[Whitepaper](../whitepaper) · [Back to ADRs](../)
