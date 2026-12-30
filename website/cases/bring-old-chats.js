addCase({
  slug: 'bring-old-chats', title: 'Bring your old conversations into CX', area: 'Everyday', minutes: 5,
  situation: 'You fixed a cart bug with Codex in my-app and worked on a receipt with Claude in my-site. You want to find both conversations in CX.',
  steps: [
    {title: 'Close Codex, Claude and CX', text: 'Exit all three before you start. The importer reads your conversations from these folders on your computer.', screen: 'files',
      lines: [['dir', '~/.codex/', 'Codex conversations'], ['dir', '~/.claude/', 'Claude conversations']]},
    {title: 'Preview the import', text: 'Use Node 24 in a terminal outside CX. With --dry-run, the importer counts the conversations and writes nothing.', screen: 'terminal', bar: 'Your computer',
      lines: [['cmd', 'node ~/.local/share/cx/program/bin/cx-import-sessions.mjs --dry-run'], ['out', '2 conversations to copy']]},
    {title: 'Copy both conversations', text: 'The count matches the two conversations you expected. Run the same command without --dry-run.', screen: 'terminal', bar: 'Your computer',
      lines: [['cmd', 'node ~/.local/share/cx/program/bin/cx-import-sessions.mjs'], ['out', 'Copied 2 conversations']]},
    {title: 'Find your conversations in Sessions', text: 'Open Sessions from my-app. The list also shows the receipt conversation under its original project, my-site.', screen: 'terminal', bar: 'CX · Sessions',
      lines: [['cmd', 'cx sessions select ~/projects/my-app'], ['dim', 'CLI: All   Status: All'], ['out', 'my-site   Claude   Add a printable receipt'], ['out', 'my-app    Codex    Fix the cart total']]},
  ],
  result: 'Both conversations are in CX with their original projects. You can find the cart fix in my-app and the receipt in my-site.',
  commands: ['node ~/.local/share/cx/program/bin/cx-import-sessions.mjs --dry-run', 'node ~/.local/share/cx/program/bin/cx-import-sessions.mjs', 'cx sessions select ~/projects/my-app'],
  tips: ['The originals stay unchanged. If you repeat the import, CX skips conversations it already has.', 'The importer leaves out logins and settings. Add your account separately in CX.', 'Missing a conversation? Clear the search and set both CLI and Status to All.'],
  links: [['IMPORTING.md', 'Import conversations'], ['SESSIONS.md', 'Sessions']],
});
