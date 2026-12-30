# SEO and accessibility

## One story everywhere

The same facts (name, role, projects, address of the site) are told in several places. A
change of one goes to all of them:

- texts in the three message files;
- the typed roles in `widgets/intro`, jobs in `widgets/experience`, projects in
  `widgets/projects`: they are constants;
- metadata and JSON-LD in `src/shared/constants/seo.constants.ts`;
- `public/llms.txt`, which is written by hand;
- `README.md`, when it names them.

## SEO

- Canonical and alternate links, sitemap and robots are built from `SITE_URL_ENV` and the
  list of languages. No second list of alternates.
- JSON-LD holds stable facts: the name in English, its Ukrainian and Russian forms in
  `alternateName`, profiles in `sameAs`. No marketing text.
- A new page or language appears in the sitemap and in the alternates.

## Accessibility

- Landmarks and headings follow the structure of the page: one `h1`, no skipped levels.
- Every control has a clear name, translated like any other text. Its state is exposed by
  the label or an ARIA attribute.
- Decorative icons get `aria-hidden`, decorative pictures an empty `alt`.
- Focus stays visible, and everything works from the keyboard.
- What changes the address or moves to a section is a link, not a button. The language
  switcher is the one exception: it replaces the page in place.
- `scroll-padding-top` in `globals.css` keeps the sticky header off the heading of a section
  reached by a hash link. Sections set nothing of their own.
- Pictures go through `next/image` with their real size, so the page does not jump.
