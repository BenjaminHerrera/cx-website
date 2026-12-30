addCase({
  slug: 'load-tests-apart', title: 'Keep load tests apart', area: 'Automation', minutes: 3,
  situation: 'Two load tests use the same test server. Running them together would skew the results. A third issue updates the setup guide and needs no server.',
  steps: [
    {title: 'Find the two issues that share a server', text: 'In my-app, #40 and #41 both send traffic to my-server. You can work on #42 alongside either test.', screen: 'github',
      lines: [['title', 'my-app · Open issues'], ['comment', '#40', 'Load test search on my-server'], ['comment', '#41', 'Load test checkout on my-server'], ['comment', '#42', 'Update the setup guide in README.md']]},
    {title: 'Start a parallel batch', text: 'Run this from the project folder on your computer. Allow up to two issues at once. Put only the two load tests in the --exclusive group.', screen: 'terminal', bar: 'Your computer · my-app',
      lines: [['cmd', 'cx workflows issues 40 41 42 --parallel --max 2 --exclusive 40,41 --authorize --background'], ['dim', 'Keep the batch ID and log file path that CX prints.']]},
    {title: 'See what can run together', text: 'Here is one possible schedule. Search starts first, so checkout waits. The guide can use the second slot.', screen: 'board',
      lines: [['col', 'Waiting', ['#41 Checkout load test']], ['col', 'Running', ['#40 Search load test', '#42 Setup guide']], ['col', 'Done', []]]},
    {title: 'Follow the second load test', text: 'Once #40 finishes, #41 can start. In this run, work on the guide is still going.', screen: 'board',
      lines: [['col', 'Waiting', []], ['col', 'Running', ['#41 Checkout load test', '#42 Setup guide']], ['col', 'Done', ['#40 Search load test']]]},
  ],
  result: 'The two load tests took turns on my-server. Work on the guide continued through both tests.',
  commands: ['cx workflows issues 40 41 42 --parallel --max 2 --exclusive 40,41 --authorize --background'],
  tips: ['The limit of two applies to the whole batch. On its own, it would let both load tests run together.', 'Name the files in each issue. CX uses those names to spot work that may overlap and runs issues that name the same file one at a time.'],
  links: [['WORKFLOWS.md#parallel-dispatch', 'Work in Parallel']],
});
