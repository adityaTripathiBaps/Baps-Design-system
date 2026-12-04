#!/usr/bin/env bash
# CI only. Runs a command; if it fails, posts the last lines of its output as
# one error annotation, which the GitHub API serves without signing in (the
# raw job log does not).
#
#   bash tools/ci-run.sh pnpm nx run storybook-host:guards
set -o pipefail
log=$(mktemp)
"$@" 2>&1 | tee "$log"
rc=$?
if [ "$rc" -ne 0 ]; then
  msg=$(tail -n "${CI_RUN_TAIL:-60}" "$log" | sed 's/\x1b\[[0-9;]*m//g' | sed ':a;N;$!ba;s/%/%25/g;s/\r/%0D/g;s/\n/%0A/g')
  echo "::error title=$* (exit $rc)::$msg"
fi
exit "$rc"
