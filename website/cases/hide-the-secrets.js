addCase({
  slug: 'hide-the-secrets', title: 'Keep .env out of sight', area: 'Everyday', minutes: 2,
  situation: 'You want help with a CSV importer. The assistant needs the code, but you want to hide your local settings and data.',
  steps: [
    {title: 'Check your local project', text: 'Before you start CX, check that .env and the private-data folder already exist in my-app.', screen: 'files',
      lines: [['dir', '~/projects/my-app/', 'On your computer'], ['file', '.env', '4 settings'], ['dir', 'private-data/', 'Contains orders.csv'], ['file', 'import.js', 'CSV importer']]},
    {title: 'Save the two paths', text: 'Create .codexignore in the my-app folder. Write one path per line, relative to that folder. Save the file before starting CX.', screen: 'terminal', bar: '~/projects/my-app/.codexignore',
      lines: [['out', '.env'], ['out', 'private-data']]},
    {title: 'Open the project in CX', text: 'Ask the assistant to check the two paths without printing any data.', screen: 'terminal', bar: 'Codex · my-app',
      lines: [['cmd', 'cx ~/projects/my-app'], ['me', 'Can you see .env and private-data? Tell me only the file size and how many items are in the folder.'], ['ai', 'I see both names. The .env file is 0 bytes. The private-data folder has 0 items.']]},
    {title: 'Compare the two views', text: 'The assistant sees your project under /workspace/main. Both names are still visible there, but the file and folder look empty. The importer is still available.', screen: 'files',
      lines: [['dir', '/workspace/main/', 'Inside CX'], ['file', '.codexignore', '2 paths'], ['file', '.env', 'Empty file'], ['dir', 'private-data/', 'Empty folder'], ['file', 'import.js', 'CSV importer']]},
  ],
  result: 'You can ask for help with import.js while the contents of .env and private-data stay out of view.',
  commands: ['cx ~/projects/my-app'],
  tips: ['.codexignore is not a security boundary. Keep secrets outside the directories you share.', 'If a listed path does not exist when CX starts, CX will not hide it when you create it later.', 'Use exact paths. Patterns like *.key do not work.'],
  links: [['WORKSPACES.md#hide-files-from-the-assistant', 'Hide files from the assistant']],
});
