@AGENTS.md

## Claude Code

- Speak French with Amayyas. Ask for decisions with AskUserQuestion, in short series: the recommended option first, each with its pros and cons in one line.
- The issue replaces the design phase: no brainstorming, and no spec or plan file in the repository.
- `.claude/hooks/session-start.sh` prints the state of the issues when a session starts. Run it again to refresh it.
- Name the session after its issue, for example `#3 Browser checks`. When the pull request is ready, suggest the next issue as a new session.
- Private notes are in auto memory. Read them before writing anything public, and never copy them into the repository.
