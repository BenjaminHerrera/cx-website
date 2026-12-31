addCase({
  slug: 'days-on-its-own', title: 'Let a large board work for days', area: 'Automation', minutes: 3,
  situation: 'The board of my-app has 24 open issues, some of them large, and you are away for the weekend. The queue should keep going, but not use up your whole subscription.',
  steps: [
    {title: 'Start the board with Marathon limits', text: 'Marathon allows up to 100 correction rounds and steps of four hours for each issue. The second option limits the usage of one day.', screen: 'terminal', bar: '~/projects/my-app',
      lines: [['cmd', 'cx workflows supervise --board acme/4 --limits marathon --tokens-per-day 50M --decide --authorize']]},
    {title: 'Read the summary in the morning', text: 'A Marathon queue tells you once a day what is finished, what is in progress and what needs you. For that, you need the Discord bot.', screen: 'discord', bar: 'my-app',
      lines: [['bot', 'Since Jan 09, 08:00: 5 finished (#12, #13, #15, #16, #18), 2 in progress (#19, #20), 17 still to come. Measured usage: 41.3 million tokens.']]},
    {title: 'Let it rest', text: 'When the limit of the day is reached, the steps in progress end first. The next ones begin after midnight, on the clock of your computer.', screen: 'terminal', bar: '~/projects/my-app',
      lines: [['cmd', 'cx workflows supervision-status'], ['dim', 'Shows each issue, the usage of today and when the queue goes on.']]},
    {title: 'Give one issue less room', text: 'Issue #21 is small and should not try for days. You change its limits while the queue works, and nothing is interrupted.', screen: 'terminal', bar: '~/projects/my-app',
      lines: [['cmd', 'cx workflows supervise QUEUE --limits-for 21=standard']]},
  ],
  result: 'The queue works through the weekend and pauses when a day has used enough. You hear from it in the morning, and right away if only you can decide something.',
  commands: ['cx workflows supervise --board acme/4 --limits marathon --tokens-per-day 50M --decide --authorize', 'cx workflows supervision-status', 'cx workflows supervise QUEUE --limits-for 21=standard'],
  tips: ['Marathon has limits as well. An issue that gets nowhere still stops and asks.', 'Without --limits, a queue has the Standard limits.'],
  links: [['WORKFLOWS.md#limit-tiers', 'How Far It Goes by Itself'], ['WORKFLOWS.md#keep-a-queue-moving', 'Keep a Queue Moving']],
});
