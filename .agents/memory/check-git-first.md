---
name: Check git history before assuming content is lost
description: Always check git log before telling the user something is missing or rebuilding it.
---

If the user says content existed before and appears to be missing from the codebase, run `git log --oneline <file>` and `git show <commit> -- <file>` before concluding it is gone.

**Why:** A rebuild was done unnecessarily after incorrectly claiming James Harvey's bio text was not saved. It was in git history all along. This wasted the user's time and credits, and they were rightly upset.

**How to apply:** Any time content seems missing — commented-out sections, deleted components, removed copy — check git history first. Only tell the user it's gone after confirming it is not in any reachable commit.
