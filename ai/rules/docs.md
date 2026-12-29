# Docs

Docs are read at the start of every task, so they stay short. The code shows how; the
docs say where (`ai/map.md`), what must hold (`ai/rules/`) and why (`ai/decisions/`).

- **One fact, one home.** Search before you add a fact; link to it instead of repeating
  it.
- **Planned is marked.** What is not built is never described as existing. The mark names
  its task, and that task removes the mark.
- **No history.** No measurements, check logs or "since MY-..." in rules and the map. They
  belong to commits, plans and the tracker.
- **Only this project.** No comparisons with other projects of the author.
- **Update what the change made wrong**, in the same branch: a new or moved folder goes to
  the map, a new pattern to its rule, a lasting choice to a decision, setup and commands to
  `README.md`.
- **Links work.** A moved file takes every link to it along.
- **Size.** A rules file has at most about 100 lines, the map too, a decision about 30. A
  longer one is split by topic; a rule is not cut to fit.
- **README is for people**: what this is, how to run it. Agent rules do not go there.
- Prose wraps at about 90 characters.
