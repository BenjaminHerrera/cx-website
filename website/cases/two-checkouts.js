addCase({
  slug: 'two-checkouts', title: 'Two checkouts, one set of tools', area: 'Teams', minutes: 2,
  situation: 'You keep one checkout for daily work and another for reviewing fixes. Before you install a test tool in the review checkout, you want to know if it will affect both.',
  steps: [
    {title: 'Find the two checkouts', text: 'Both folders are on your computer. You trust both copies and they have the same Git origin.', screen: 'files',
      lines: [['dir', '~/projects/my-app/', 'Daily work'], ['file', '.git/config', 'Origin: git@my-server:team/my-app.git'], ['dir', '~/projects/my-app-review/', 'Review fixes'], ['file', '.git/config', 'Origin: git@my-server:team/my-app.git']]},
    {title: 'Check your daily checkout', text: 'Run cx env which with the project path. Look for the directory that holds your environments and the rule CX used to choose it.', screen: 'terminal', bar: 'Your computer',
      lines: [['cmd', 'cx env which ~/projects/my-app'], ['out', 'Store: ~/.local/share/cx/environments/my-app-7a31bc42'], ['out', 'Rule: origin']]},
    {title: 'Check the review checkout', text: 'Run the same command with the review path. Here too, CX chose the store by Git origin.', screen: 'terminal', bar: 'Your computer',
      lines: [['cmd', 'cx env which ~/projects/my-app-review'], ['out', 'Store: ~/.local/share/cx/environments/my-app-7a31bc42'], ['out', 'Rule: origin']]},
    {title: 'Compare the two results', text: 'The store paths match. Both rules say origin because neither checkout has an explicit store choice or an existing store for its path.', screen: 'terminal', bar: 'Your computer',
      lines: [['dim', 'Daily work · origin'], ['out', '~/.local/share/cx/environments/my-app-7a31bc42'], ['dim', 'Review fixes · origin'], ['out', '~/.local/share/cx/environments/my-app-7a31bc42']]},
  ],
  result: 'Both checkouts use the same store. If you install the test tool in an environment there, it will also be available when you use that environment for daily work.',
  commands: ['cx env which ~/projects/my-app', 'cx env which ~/projects/my-app-review'],
  tips: ['Share a store only between checkouts you trust. Either checkout can change packages, the selected environment and workflow records for both.', 'CX checks CX_ENV_STORE, .cx/env, a choice made with cx env adopt and an existing path store before it checks origin. The first rule that applies wins.'],
  links: [['USAGE.md#environment-stores', 'Environment Stores']],
});
