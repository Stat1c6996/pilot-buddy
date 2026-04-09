#!/bin/bash
# Poll for Lovable commits on the 'lovable' branch
# Run periodically to detect when Lovable pushes UI changes

cd /Users/danielscher/Claude/pilot-buddy || exit 1

git fetch origin 2>/dev/null

# Check if lovable branch exists on remote
if git branch -r | grep -q 'origin/lovable'; then
  LOCAL_HEAD=$(git rev-parse HEAD 2>/dev/null)
  LOVABLE_HEAD=$(git rev-parse origin/lovable 2>/dev/null)

  # Check if there are new commits we haven't merged
  if [ "$LOCAL_HEAD" != "$LOVABLE_HEAD" ]; then
    UNMERGED=$(git log main..origin/lovable --oneline 2>/dev/null | wc -l | tr -d ' ')
    if [ "$UNMERGED" -gt "0" ]; then
      echo "LOVABLE_CHANGES_DETECTED: $UNMERGED new commits on origin/lovable"
      exit 0
    fi
  fi
fi

echo "NO_CHANGES"
exit 0
