#!/bin/bash
# Auto-push to GitHub after Claude edits — for Lovable sync workflow
# Triggered by Claude Code hook on file writes

cd /Users/danielscher/Claude/pilot-buddy || exit 1

# Only push if there are changes
if [ -n "$(git status --porcelain)" ]; then
  git add -A
  git commit -m "auto: claude changes $(date +%Y-%m-%d_%H:%M)"
  git push origin main
fi
