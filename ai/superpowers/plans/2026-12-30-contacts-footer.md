# MY-1056: contacts and footer

Files:

- `src/widgets/contacts`: new section `#contacts`, the last one in `main`: heading, text,
  buttons «Telegram» and the email (from `shared/constants`).
- `src/widgets/footer`: one row under a line: name, city, year; social links, the link to
  the code with a visible text, «Наверх».
- `src/app/[locale]/page.tsx`: the widget, and `id="top"` on the wrapper, so that the
  keyboard focus moves to the start of the page together with the scroll.
- Messages: namespaces `contacts` and `footer`; drop the keys of `common` left unused.
- `ai/map.md`, `README.md`: name the new section.

Order: contacts, then the footer, then the docs.

Check: the commands of `AGENTS.md`; the page at 360, 768, 1440 px, both themes, three
languages; Tab after «Наверх»; selecting the address with the mouse.
