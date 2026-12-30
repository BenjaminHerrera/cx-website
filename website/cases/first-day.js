addCase({
  slug: 'first-day', title: 'From nothing to your first fixed bug', area: 'Everyday', minutes: 10,
  situation: 'You have a Codex account and a project with a small bug. CX is not installed yet.',
  steps: [
    {title: 'Install CX', text: 'Get the repository and run the installer. It builds the container image once. Add the export line to ~/.bashrc too, so new terminals can find cx.', screen: 'terminal', bar: 'Your computer',
      lines: [['cmd', 'git clone https://github.com/BenjaminHerrera/CX.git'], ['cmd', 'cd CX && ./install.sh'], ['cmd', 'export PATH="$HOME/.local/bin:$PATH"'], ['cmd', 'cx --doctor'], ['dim', 'Fix anything marked MISSING before you continue.']]},
    {title: 'Add your account', text: 'The account gets its own private profile. Your normal Codex installation stays as it is.', screen: 'terminal', bar: 'Your computer',
      lines: [['cmd', 'cx accounts add --agent codex --account personal --auth subscription'], ['cmd', 'cx --agent codex --account personal --login'], ['dim', 'Open the link, sign in and come back.']]},
    {title: 'Open the project', text: 'Choose the account from a short list. Without earlier conversations, CX starts a new one.', screen: 'terminal', bar: 'Codex · personal · my-app',
      lines: [['cmd', 'cx ~/projects/my-app'], ['me', 'The total on the invoice page is wrong. Find out why and fix it.'], ['ai', 'The discount is subtracted twice, in cart.js and in invoice.js. I removed the second one and added a test.']]},
    {title: 'Look at the result', text: 'The assistant worked on your real files, so you see the change in your own editor.', screen: 'files',
      lines: [['dir', '/workspace/main/', 'Your project on your computer'], ['file', 'invoice.js', 'Changed'], ['file', 'invoice.test.js', 'New'], ['dir', '/workspace/cx-external/', 'Empty, because you shared nothing else']]},
  ],
  result: 'A fixed bug with a test. The next time, cx ~/projects/my-app opens the menu with this conversation.',
  commands: ['cx --doctor', 'cx accounts add --agent codex --account personal --auth subscription', 'cx --agent codex --account personal --login', 'cx ~/projects/my-app'],
  tips: ['For Claude Code, use --agent claude.', 'You need Linux or WSL2 with Docker, Git, Bash 4 or newer and Python 3.11 or newer.'],
  links: [['GETTING-STARTED.md', 'Getting Started'], ['INSTALL.md', 'Installation']],
});
