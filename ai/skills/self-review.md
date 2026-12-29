---
name: self-review
description: Read the whole diff of a task branch of this portfolio before handing it over. Use at the review step of a task, by the agent that wrote it and by whoever leads a batch of tasks.
---

# Self-review

Read `git log --stat main..HEAD`, then `git diff main...HEAD` from the first line to the last.
Read what is there, not what you remember writing. The rules are in `ai/rules/`; this is the
order to look in.

1. **The task.** Open it again. Is each step done and each point of «Готово когда» true? Is
   there anything in the diff it did not ask for?
2. **Can it be simpler?** For every new file, option, helper and dependency: what breaks
   without it today? If nothing, delete it. Search the repository for a twin.
3. **Place and names.** Is each file where `ai/map.md` and `ai/rules/architecture.md` put it?
   Does a name say what the thing is?
4. **Server and browser.** Did `'use client'` appear on more than it needs? Does the markup
   depend on the theme or on `window`? Does the build still list every page as static?
5. **Three languages.** Are the keys the same in all message files, without leftovers? Does
   the longest text fit? Is each text right for its language, not translated word by word?
6. **Two themes.** Are colors taken from the tokens? Is the text readable in both?
7. **Phone.** 360 px: no horizontal scroll, controls large enough for a finger, nothing that
   works only on hover.
8. **Accessibility.** Keyboard, visible focus, names of controls, order of headings, less
   motion for those who asked for it.
9. **One story.** If a fact changed, did metadata, JSON-LD and `public/llms.txt` change with
   it? Do the links open?
10. **Weight.** Is a new picture in a modern format and near its shown size? Did a library
    enter the first load?
11. **Docs.** Is everything the change made wrong corrected? Is something unbuilt described
    as existing?
12. **Commits.** One step each, no fix of an earlier commit at the end?

A finding is fixed in the commit it belongs to, or it is named in the report with the reason
why it stays. Name also what was not tried by hand: green checks do not cover it.
