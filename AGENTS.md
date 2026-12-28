# Repository instructions

## GitHub network checks

- Before GitHub fetch or push operations, check whether the current command environment can reach GitHub.
- Treat `Could not resolve host` as an unresolved symptom until checking the command environment. If `dig` reports `Operation not permitted`, the environment blocked the DNS query before it reached a resolver. Request network permission for the command environment. Do not change macOS or router DNS settings based on that error alone.
- After network access is available, run `dig +time=2 +tries=1 +noall +answer github.com A` and `dscacheutil -q host -a name github.com`, then verify HTTPS with `curl -I --connect-timeout 5 https://github.com`. Use `git ls-remote origin refs/heads/main` before fetch or push.
- Network permission can be turn-scoped. Check it again at the start of a later turn and request it when needed.
- If a connected GitHub tool is used to update a branch, verify the remote commit ID and compare the local and remote tree IDs. Report different commit IDs even when the trees match. Synchronize the local branch after shell networking is available.
