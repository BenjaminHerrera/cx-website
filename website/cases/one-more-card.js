addCase({
  slug: 'one-more-card', title: 'Add an issue while the queue runs', area: 'Automation', minutes: 5,
  situation: 'CX is working through the my-app board. You print an invoice and notice that the last digit of the total is missing.',
  steps: [
    {title: 'Check the board', text: 'CX is already working on #41. When the queue started, CX listed Todo as a column it takes issues from.', screen: 'board',
      lines: [['col', 'Backlog', ['#39 Add a dark theme']], ['col', 'Todo', []], ['col', 'In Progress', ['#41 Fix the search filter']]]},
    {title: 'Open an issue in my-app', text: 'Use the same repository as the running queue. Describe how to see the problem and what the fix should do.', screen: 'github',
      lines: [['title', 'my-app #42 · Show the full invoice total'], ['state', 'Open'], ['comment', 'You', 'Print an invoice for $125.50 on A4 paper. The total reads $125.5 at the right edge. Keep both decimal places inside the page.']]},
    {title: 'Add #42 to Todo', text: 'Put the new issue on the board in Todo. While work is active, new cards join the queue within five minutes.', screen: 'board',
      lines: [['col', 'Backlog', ['#39 Add a dark theme']], ['col', 'Todo', ['#42 Show the full invoice total']], ['col', 'In Progress', ['#41 Fix the search filter']]]},
    {title: 'Watch for In Progress', text: 'Joining the queue and starting work can happen at different times. When CX starts #42, it moves the card to In Progress.', screen: 'board',
      lines: [['col', 'Backlog', ['#39 Add a dark theme']], ['col', 'Todo', []], ['col', 'In Progress', ['#41 Fix the search filter', '#42 Show the full invoice total']]]},
  ],
  result: 'CX is working on the invoice fix in the same queue. The dark theme stays in Backlog.',
  commands: ['cx workflows supervision-status'],
  tips: ['If everything was already done, a new card can take up to half an hour to join.', 'Changed your mind? Move a waiting card to Backlog. CX leaves it there until you move it out.'],
  links: [['WORKFLOWS.md#keep-a-queue-moving', 'Keep a Queue Moving']],
});
