# ADR-0006 · Ruby version for exercises and applied examples

- Date: 2026-12-03
- Status: Proposed (implemented on the site; community ratification pending)

## Context

Ruby instructions for exercises and applied examples used different baselines. Phrases such as “Ruby 2.6+” or “a maintained stable release” implicitly promised compatibility with old versions and left Docker and local environments inconsistent. The project needs one shared Ruby series so learners can run the same examples under a consistent baseline.

## Decision

- Ruby code authored and distributed by this project for lessons, exercises, applied examples, off-chain reference models, helper scripts and Ruby tests uses a maintained stable release in the **Ruby 4.0 series (4.0.x)**. Do not use previews or release candidates.
- For local installations, use the latest stable Ruby 4.0.x patch release available at the time. Record the output of `ruby -v` when sharing or reproducing experiment results.
- The shared Docker environment uses the official Ruby image `ruby:4.0-bookworm`, which follows patch updates within the 4.0 series. Record the image digest when exact container reproduction is required.
- Ruby is not required where another language is needed for the task, such as circuit descriptions, EVM contracts or proving tools. External implementations follow the languages and versions specified by their own projects.

Check Ruby series maintenance and patch releases in the [official Ruby release list](https://www.ruby-lang.org/en/downloads/releases/). Check Docker tags in the [official Ruby image listing](https://hub.docker.com/_/ruby).

## Alternatives

- **Keep broad compatibility with Ruby 2.6 and newer:** This retains the burden of supporting old environments and fails to establish a consistent Ruby 4.0 baseline.
- **Pin every environment to one patch release:** This helps exact reproduction but requires frequent repository updates to receive security and maintenance patches. Use the floating official 4.0 series tag for ordinary work; record the exact patch and image digest for experiments that need strict reproduction.
- **Always use the newest major release:** Compatibility and migration timing would vary across materials. The project therefore names the 4.0 series explicitly.

## Consequences

Execution instructions and the shared Docker environment for exercises and applied examples use Ruby 4.0.x. Distributed code is expected to run on Ruby 4.0; compatibility with older versions is not guaranteed. Instructions for Node.js, Circom, Solidity, Rust, Python and external implementations remain governed by their respective requirements.

## Review conditions

Revisit this decision when Ruby 4.0 is no longer maintained or a newer stable series offers a clear learning or operational benefit. Before migrating, review the distributed code, exercise instructions and Docker environment, and record the change in a new ADR.
