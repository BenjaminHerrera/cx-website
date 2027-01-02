# CX Website

The website of [CX](https://github.com/BenjaminHerrera/CX), which runs Codex and
Claude Code in a container on your own computer. It has an interactive tour and many
use cases to click through: <https://benjaminherrera.github.io/cx-website/>

## Look at It

```bash
python3 -m http.server -d website 8000
```

Then open <http://localhost:8000>. There is no build step, and nothing to install.

## Change It

| Part | Where |
|---|---|
| Start page with the demos | `website/index.html`, `app.js`, `data.js` |
| Use cases | One file each in `website/cases/`, shown by `cases.js` |
| Colors and layout | `website/style.css`, `cases.css` |
| Movement | `website/motion.js` |
| Rules for texts and use cases | [AGENTS.md](AGENTS.md) |

Run the check before you commit. It needs Node.js 22 or newer and no packages:

```bash
node test.js
```

It checks the format of the use cases, the links between the pages, and that every CX
command, option and handbook section exists. For that, `reference/` holds a copy of
the CX handbook, currently from CX 2.12.1. After a new CX release, copy the pages from
`docs/` of CX again and run the check.

Every change on `main` that passes the check goes online by itself. If GitHub fails to
upload it, open **Actions**, choose **Publish Website** and select **Run workflow**.

## How It Was Made

Almost all use cases were written, reviewed and merged by CX itself. It worked through a
simulated project board with 57 issues, three at a time, started with one sentence.

## License

[MIT](LICENSE)
