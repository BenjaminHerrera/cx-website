addCase({
  slug: 'answer-on-the-bus', title: 'Answer a question from the bus', area: 'Phone', minutes: 2,
  situation: 'Claude Code works on your computer at home. On the way to the city it needs a decision from you.',
  steps: [
    {title: 'Start at your desk', text: 'You already joined this session by writing in its Discord channel. Write the task in the terminal and leave the session open.', screen: 'terminal', bar: 'Claude Code · personal · shop',
      lines: [['me', 'Add an export to the reports page.'], ['ai', 'I am looking at the reports page and its data.']]},
    {title: 'Your phone rings', text: 'Discord notifies you about the question. Progress and intermediate steps stay silent.', screen: 'discord', bar: 'add-an-export',
      lines: [['quiet', 'You wrote on your computer: Add an export to the reports page.'], ['bot', 'Which format should the export have?', ['CSV', 'Excel', 'Both']]]},
    {title: 'Tap an answer', text: 'One tap is enough. You can also type something else.', screen: 'discord', bar: 'add-an-export',
      lines: [['bot', 'Which format should the export have?'], ['you', 'CSV'], ['quiet', 'Working · Editing reports.ts']]},
    {title: 'The work goes on at home', text: 'The terminal shows the answer. Nobody has to press a key there.', screen: 'terminal', bar: 'Claude Code · personal · shop',
      lines: [['dim', 'Answered in Discord: CSV'], ['ai', 'The export is ready. It contains the visible columns, and the tests pass.']]},
  ],
  result: 'The export is finished when you arrive. The conversation is the same on both devices.',
  commands: ['cx discord setup', 'cx discord start', 'cx discord add ~/projects/shop'],
  tips: ['The first answer counts, no matter on which device.', 'Answer secret questions only on the computer.'],
  links: [['DISCORD.md', 'CX on Your Phone']],
});
