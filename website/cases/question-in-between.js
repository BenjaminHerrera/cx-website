addCase({
  slug: 'question-in-between', title: 'Answer a workflow question', area: 'Issues', minutes: 2,
  situation: 'You started work on issue #42 from your computer. The date parser crashes when someone leaves the date blank. The issue leaves out what the parser should return.',
  steps: [
    {title: 'Read the question in Discord', text: 'The workflow is blocked until you answer. CX has yet to post its plan. The notification in the workflows channel shows the full question.', screen: 'discord', bar: '🔒-workflows',
      lines: [['bot', 'my-app #42 · When the date field is empty, should the parser return null or show an error?', ['Answer']]]},
    {title: 'Tap Answer', text: 'The date is optional. Tap Answer below the question and write what the parser should do.', screen: 'discord', bar: '🔒-workflows',
      lines: [['bot', 'my-app #42 · When the date field is empty, should the parser return null or show an error?'], ['you', 'Empty input returns null']]},
    {title: 'Or answer from your computer', text: 'Skip this if you answered in Discord. In the project folder, find the same question in the list. Copy its full workflow ID into the answer command.', screen: 'terminal', bar: 'Your computer · my-app',
      lines: [['cmd', 'cx workflows list --json'], ['cmd', 'cx workflows answer 1a2b3c4d-2731-47db-8ca1-69d45271ba53 --text "Empty input returns null" --authorize']]},
    {title: 'See your decision in the plan', text: 'CX adds your decision to the brief that all workers use. Work continues. Since you answered before the plan was posted, CX includes your answer on GitHub.', screen: 'github', bar: 'my-app',
      lines: [['title', '#42 · Fix the crash on a blank date'], ['comment', 'my-account', 'Empty input returns null. I will update the date parser and add a test for an empty field.']]},
  ],
  result: 'The workflow continues with a clear rule for blank dates. The workers can now test that the parser returns null.',
  commands: ['cx workflows list --json', 'cx workflows answer ID --text "Empty input returns null" --authorize'],
  tips: ['An answer cannot approve sensitive files or raise a limit. The Discord card tells you when you need your computer.', 'Keep passwords and tokens out of your answer. CX refuses text that looks like either one.'],
  links: [['WORKFLOWS.md#answer-a-question', 'Answer a Question'], ['DISCORD.md#follow-issue-workflows', 'Follow Issue Workflows']],
});
