# Rules for This Website

The site shows people what they can do with CX. Everything in `website/` is
static: no build step, no packages, no external scripts.

**Facts.** `reference/` is the handbook of CX. Use only features, commands,
options and behavior that you find there. If the handbook does not say it, leave
it out. Do not change `reference/`.

**A use case** is one file, `website/cases/SLUG.js`, with one `addCase({...})`.
Read `website/cases/first-day.js` and `website/cases/answer-on-the-bus.js` as
examples. All slugs are already in `cases/list.js`, so you do not change it.

- 4 to 7 steps that tell one concrete situation from start to end. Show on each
  screen what a person really sees or types there, with believable sample data.
- Use at least two kinds of screens: `terminal`, `discord`, `github`, `files`,
  `board`. The kinds of lines are in `test.js` under `KINDS`.
- `tips` contain what surprises people or protects them, not advertising.

**Language.** Simple, friendly English for people who do not know CX. Short
sentences, no slogans, no long dashes, no emoji except those that CX itself shows.
Names are neutral, such as `my-app` and `my-server`. Never use names of real people,
companies or private projects.

**Movement** goes through `website/motion.js` (`Motion.morph`, `enter`, `slide`,
`type`, `glide`, `blend`), so that it matches everywhere. It shows where something
comes from or goes to. It is short, never blocks a click, and the page also works
without it: people can switch movement off in their system.

**Check:** `node test.js SLUG` checks the format, the commands and the links of
your use case. `node test.js` checks the whole site. Both need no packages.
