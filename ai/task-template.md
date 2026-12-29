# Task template

The structure of every task. The task is written in Russian, with the headings exactly as
below. Where tasks live and which statuses they have: "Tracker" in `AGENTS.md`.

One task is one branch that the author can review in one sitting. Larger work is several
tasks. Sections marked _(optional)_ and empty ones are left out, without placeholders.

The title starts with the area and stays short: `Веб:` for the site, `Процесс:` for tools,
checks and docs.

## Порядок _(optional)_

What this task comes after and why, and what builds on it. Tasks are named by their id.

## Решения автора (дата) _(optional)_

Answers the author gave before the work started. They are final.

## Зачем

What is wrong or missing now and what changes for a visitor or for the author. One or two
paragraphs.

## Что сделать

Numbered steps: sections, texts, files, what must not break. A choice left for later is
written as «решить в плане»: the plan then waits for the author's approval.

## Готово когда

What a person can see or run: «при X страница показывает Y», not «сделано».

## Риски и крайние случаи _(optional)_

What can break and which other tasks it affects.

## Вне задачи _(optional)_

What is left out on purpose, with links to its tasks.

## Обязательно проверить и обновить

Keep the lines that apply:

- [ ] `ai/superpowers/`: план до кода, спека при новом поведении
- [ ] Тексты на трёх языках
- [ ] Метаданные, JSON-LD и `public/llms.txt`, если изменились факты
- [ ] `README.md`, если изменились установка, команды или переменные окружения
- [ ] `ai/map.md`, если что-то добавлено, перемещено или удалено
- [ ] `ai/rules/`, если изменился подход
- [ ] `ai/decisions/`, если принято долгое решение

## Проверка

Keep the lines that apply:

- [ ] Команды из раздела «Checks» в `AGENTS.md`
- [ ] Страница в браузере, как описано в `ai/rules/definition-of-done.md`
