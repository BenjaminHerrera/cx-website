addCase({
  slug: 'one-notes-file', title: 'Share one notes file with the assistant', area: 'Everyday', minutes: 2,
  situation: 'You fixed the invoice total in my-app. Your checklist is in ~/notes.md, outside the project. You want to mark the fix as done.',
  steps: [
    {title: 'Open the project with your notes', text: 'Use --add-file to share just the checklist. The file must already exist, and you need to be able to read and write it.', screen: 'terminal', bar: 'Your computer',
      lines: [['cmd', 'cx ~/projects/my-app --add-file ~/notes.md']]},
    {title: 'Find the checklist in CX', text: 'The assistant sees your project in /workspace/main and your notes in /workspace/cx-external.', screen: 'files',
      lines: [['dir', '/workspace/main/', 'my-app'], ['dir', '/workspace/cx-external/', 'Shared files'], ['file', 'notes.md', '- [ ] Fix the invoice total']]},
    {title: 'Tick off the fix', text: 'Ask the assistant to edit the existing file in place. Leave the next task open.', screen: 'terminal', bar: 'my-app',
      lines: [['me', 'Edit /workspace/cx-external/notes.md in place. Check off “Fix the invoice total” and leave the rest alone.'], ['ai', 'I marked the invoice fix as done. “Check the print layout” is still open.']]},
    {title: 'Check the original file', text: 'Open ~/notes.md on your computer. The change is already there because CX shares the original file.', screen: 'files',
      lines: [['file', '~/notes.md', '- [x] Fix the invoice total']]},
  ],
  result: 'Your checklist shows the invoice fix as done. The notes stay outside my-app.',
  commands: ['cx ~/projects/my-app --add-file ~/notes.md'],
  tips: ['With --add-file, CX shares the file itself. Saving by replacing it with a new file fails. If your editor saves that way, you can share a separate notes folder with --add-dir.'],
  links: [['WORKSPACES.md', 'Workspaces and shared files']],
});
