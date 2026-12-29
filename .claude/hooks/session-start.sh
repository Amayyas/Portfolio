#!/bin/sh
# Prints where the v1 issues stand, so that a new session can start without any explanation.

BRANCH=$(git branch --show-current)
export BRANCH

# Only the milestone and Amayyas's own pull requests: anyone can open the others, and their text would reach the agent.
gh issue list --milestone v1 --state all --limit 100 --json number,title,state,body --jq '
  def name: "#\(.number) \(.title)";
  def empty_boxes: [.body | scan("- \\[ \\]")] | length;
  def dependencies: [.body | split("## Dependencies")[1] // "" | split("\n## ")[0] // "" | scan("#([0-9]+)")[0] | tonumber];

  sort_by(.number)
  | map(select(.state == "OPEN").number) as $open
  | (.[] | select(.body | contains("- Branch: `\(env.BRANCH)`")) | "Issue of this branch: \(name), \(.state), \(empty_boxes) empty boxes"),
    (.[] | select(.state == "CLOSED" and empty_boxes > 0) | "Closed with empty boxes: \(name), \(empty_boxes) left"),
    (.[] | select(.state == "OPEN" and (dependencies | all(IN($open[]) | not))) | "Open, dependencies closed: \(name)")
' && gh pr list --author @me --json number,title,headRefName --jq '
  .[] | "Open pull request: #\(.number) \(.title), from \(.headRefName)"
' || echo "GitHub did not answer: read the issues with gh before starting."
