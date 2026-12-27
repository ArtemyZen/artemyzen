# Portfolio languages

The eight public pages support English (source text), Serbian Latin and Russian.
The entire `ishtardev/` directory is deliberately excluded.

- `translations-sr.js` and `translations-ru.js`: English-to-Serbian/Russian text dictionaries. Keep project titles,
  people, album/song titles and publication brands in their original spelling.
- `i18n.js`: header EN / SR / RU controls, accessible labels, metadata text,
  dynamic DOM updates and internal links. Query `?lang=en`, `?lang=sr` or `?lang=ru` overrides
  the saved `artemyzen-language` preference. Switching preserves the current
  section, carousel selection and game state.
- `language-switcher.css`: scoped language controls and small-screen layout.
- English remains available without JavaScript. Videos, PDF publications,
  external pages and text embedded in artwork images are not re-created.

New public copy should receive an entry in both translation files. Reusable numbered
gallery labels are translated by patterns in `i18n.js`. Signals narrative text is
translated before its typing animation starts, without altering audio or gameplay.
