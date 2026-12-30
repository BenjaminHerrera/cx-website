addCase({
  slug: 'one-check-less', title: 'Leave a check out for one issue', area: 'Automation', minutes: 2,
  situation: 'All issues of your queue have to pass the test “schema”. But issue #81 creates the schema, so the test cannot pass before #81 is done.',
  steps: [
    {title: 'Look at the queue', text: 'Every issue got the same tests. That is right for #35 and #38, but not for #81.', screen: 'board',
      lines: [['col', 'Todo', ['#81 Create the schema', '#35 Save the orders', '#38 List the orders']], ['col', 'In Progress', []], ['col', 'Done', []]]},
    {title: 'Say which issue is different', text: 'You can do that while the queue runs. The other issues keep the test.', screen: 'terminal', bar: 'Claude Code · personal · my-app',
      lines: [['me', 'Issue #81 creates the schema. Leave the check “schema” out for it, and keep it for the others.'], ['ai', 'Done. #81 goes without “schema”. #35 and #38 still have to pass it.']]},
    {title: 'Read the pull request of #81', text: 'The other tests ran as usual, and the review did too.', screen: 'github',
      lines: [['title', '#82 Create the schema'], ['state', 'Merged'], ['check', 'Unit tests passed', 'ok']]},
    {title: 'See the others pass the test', text: 'Now the schema exists. The test that was left out for #81 passes for the next issue.', screen: 'github',
      lines: [['title', '#83 Save the orders'], ['state', 'Merged'], ['check', 'Unit tests passed', 'ok'], ['check', 'Schema test passed', 'ok']]},
  ],
  result: 'One issue got an exception. The queue did not have to start again, and the rule stays for all others.',
  commands: ['cx workflows supervise QUEUE --skip-check 81=schema', "cx workflows supervise QUEUE --check-for '81:unit=npm test'"],
  tips: ['With --check-for, one issue gets a test of its own.', 'At least one real test has to remain for each issue.'],
  links: [['WORKFLOWS.md#check-environment', 'Local tests'], ['WORKFLOWS.md#keep-a-queue-moving', 'Keep a queue moving']],
});
