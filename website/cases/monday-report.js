addCase({
  slug: 'monday-report', title: 'Get a report every weekday morning', area: 'Phone', minutes: 2,
  situation: 'Your team meets at nine each weekday. You want to know which tasks in my-app are blocked before the meeting.',
  steps: [
    {title: 'Find the team checklist', text: 'On Friday afternoon, you check where the team records progress. Each task in tasks.md has a status and a short note.', screen: 'files',
      lines: [['dir', 'my-app/', 'Project folder'], ['file', 'tasks.md', 'Team checklist'], ['file', 'README.md', 'Setup instructions']]},
    {title: 'Set the time in Discord', text: 'In the project conversation, set a timer for Monday through Friday. The bot uses the local time on your computer.', screen: 'discord', bar: 'my-app',
      lines: [['you', '/timer when: weekdays 8:30 text: Read tasks.md. Count the finished tasks and list each blocked task with its reason.']]},
    {title: 'Check the schedule', text: 'Type /timer on its own to see the timers in this conversation. You can pause the report here when you go on holiday.', screen: 'discord', bar: 'my-app',
      lines: [['you', '/timer'], ['bot', 'Weekdays 8:30 · Read tasks.md. Count the finished tasks and list each blocked task with its reason.']]},
    {title: 'Read the Monday report', text: 'At 8:30 on Monday, the timer sends your request to the same conversation. Discord notifies you when the report is ready.', screen: 'discord', bar: 'my-app',
      lines: [['you', 'Read tasks.md. Count the finished tasks and list each blocked task with its reason.'], ['bot', '6 of 10 tasks are done. Two are blocked. The invoice export needs a sample file. The checkout page is waiting for the new tax rates.']]},
  ],
  result: 'You know what to ask for at nine. On Tuesday morning, the timer asks for a fresh report from the same checklist.',
  commands: ['/timer when: weekdays 8:30 text: Read tasks.md. Count the finished tasks and list each blocked task with its reason.', '/timer'],
  tips: ['If the assistant is busy or waiting for an answer, a fixed-time run can wait up to an hour. Your report may arrive after the meeting starts.', 'Each run counts as a message against your account limits.'],
  links: [['DISCORD.md#timers', 'Timers in Discord']],
});
