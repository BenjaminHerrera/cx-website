# Add a use case

## View the site

Open `website/index.html` in your browser and choose **All use cases**.
The site is static. You can open it without building it or installing packages.
To preview one case, open `website/usecases.html#first-day` in the browser.
Replace `first-day` with your slug and reload after each edit.

## Write the case

Read [first-day](cases/first-day.js) for terminal and file examples.
See [answer-on-the-bus](cases/answer-on-the-bus.js) for Discord buttons.
Use only the [handbook](../reference/) for CX features, commands and behavior.

Find your slug in `CASES` in [cases/list.js](cases/list.js). Leave that list alone.
Create `website/cases/SLUG.js`, or edit it if it exists. Call `addCase({...})` once.
Use short sentences and sample names like `my-app`. For each length limit below,
use at least 3 characters and leave no spaces at either end.

- Set `slug` to the filename without `.js`. Give it a `title` of up to 60 characters.
  Pick an `area` from `AREAS` in the list. Set `minutes` to a whole number from 1 to 60.
- Describe one concrete problem in `situation` (up to 200 characters).
- Make `steps` an array of 4 to 7 objects. Show how the person solves the problem.
  Each step needs a `title` (up to 48 characters), `text` (up to 220), a `screen`
  and an array of 1 to 9 `lines`. Use at least two screen types across the steps.
- Say what changed in `result` (up to 240 characters).
- Put 1 to 6 command strings in `commands` for readers to copy.
- Add up to 3 optional `tips` (up to 200 characters each) about surprises or risks.
- Include at least one entry in `links`, such as `['DISCORD.md', 'Phone setup']`.
  You can append `#section` to the handbook filename. Labels can have up to 40 characters.

## Show what people see or type

Each line starts with a kind from `KINDS` in [test.js](../test.js).
Use `[kind, text]` with up to 420 characters of text for non-board screens.
For example, `['you', 'CSV']` shows a Discord reply.

| Screen | Line kinds | Details |
| --- | --- | --- |
| `terminal` | `cmd`, `out`, `me`, `ai`, `dim` | Omit the prompt from commands. |
| `discord` | `bot`, `you`, `quiet` | A third item can list button labels in an array. |
| `github` | `title`, `comment`, `check`, `state` | Use `['comment', author, message]` or `['check', name, status]`. |
| `files` | `dir`, `file` | A third item can describe the path. |
| `board` | `col` | Use a column name and an array of cards, like `['col', 'Done', ['Fix totals']]`. |

## Check your work

Run `node test.js` from the repository root. It checks for duplicate slugs,
unlisted files, invalid case fields, screen and line errors, and some text and URL restrictions.
It checks selected CX subcommands and long options in `cmd` lines and `commands`
against the handbook. It also checks handbook filenames and section anchors in `links`.
It checks relative resource paths and duplicate IDs in `index.html`, `usecases.html`
and `404.html`. It checks JavaScript syntax in `motion.js`, `app.js`, `data.js` and `cases.js`.

The site check skips listed cases with no file. Run `node test.js SLUG` (for example,
`node test.js first-day`) to run all the same checks and require that case file to exist.
