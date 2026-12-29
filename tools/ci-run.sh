#!/usr/bin/env bash
# CI only. Runs a command; if it fails, posts its output as one error
# annotation, which the GitHub API serves without signing in (the raw job log
# does not).
#
#   bash tools/ci-run.sh pnpm nx run storybook-host:typecheck
#   CI_RUN_GREP='^── |FAIL|ERR|Error' bash tools/ci-run.sh pnpm nx run storybook-host:guards
#
# CI_RUN_GREP: also include every line matching this extended regex, so a
# long run's early failures are not cut off by the tail. CI_RUN_TAIL: how
# many closing lines to include (default 60). CI_RUN_GREP_AFTER: lines of
# context after each match (default 0).
set -o pipefail
log=$(mktemp)
"$@" 2>&1 | tee "$log"
rc=$?
if [ "$rc" -ne 0 ]; then
  # Tail FIRST: GitHub cuts an annotation at about 4 KB, and a long run's
  # verdict (the guards summary, the failing test) is at the end of the log.
  # With the grep block first, the cut landed before the summary and a failed
  # guard could not be named from the annotation.
  {
    # Per-story verdicts first (check-interactions prints "<id>  FAIL: ..."):
    # the summary below names only the guard, and the 4 KB cut fell before
    # the story name on 624465e.
    if grep -qE ' FAIL: | NO VERDICT| NO PLAY DETECTED' "$log"; then
      echo '── failing stories ──'
      grep -E ' FAIL: | NO VERDICT| NO PLAY DETECTED' "$log" | head -n 20
    fi
    tail -n "${CI_RUN_TAIL:-60}" "$log"
    if [ -n "${CI_RUN_GREP:-}" ]; then
      echo '── matches ──'
      grep -E -A "${CI_RUN_GREP_AFTER:-0}" "$CI_RUN_GREP" "$log" | head -n 400
    fi
  } > "$log.msg"
  msg=$(sed 's/\x1b\[[0-9;]*m//g' "$log.msg" | sed ':a;N;$!ba;s/%/%25/g;s/\r/%0D/g;s/\n/%0A/g')
  echo "::error title=$* (exit $rc)::$msg"
fi
exit "$rc"
