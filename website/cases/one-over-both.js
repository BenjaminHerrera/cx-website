addCase({
  slug: 'one-over-both', title: 'One issue at a time over two repositories', area: 'Automation', minutes: 3,
  situation: 'Your shop has a web app and a server, each with its own queue. Your laptop is small, so you want only one issue in progress over both of them.',
  steps: [
    {title: 'Look at the folder', text: 'Both repositories are in the folder that you open. Each one has open issues.', screen: 'files',
      lines: [['dir', '~/projects/shop/', 'The folder that you open'], ['dir', 'web/', 'Repository of the web app'], ['dir', 'server/', 'Repository of the server']]},
    {title: 'Say that one means one', text: 'Without this wish, each repository would work on one issue, so two at once.', screen: 'terminal', bar: 'Codex · personal · shop',
      lines: [['me', 'Work on the open issues of web and server without my input. Only one issue at a time over both repositories.'], ['ai', 'I started one queue for web and one for server. They share one limit, so only one issue is in progress.']]},
    {title: 'See who has the place', text: 'The server has the place. The web app waits, although nothing in its own repository is in progress.', screen: 'board',
      lines: [['col', 'Todo', ['web #35 Show the stock']], ['col', 'In Progress', ['server #58 Send the stock']], ['col', 'Done', []]]},
    {title: 'Watch the place move on', text: 'As soon as #58 is merged, the web app gets the place. You do not have to tell anybody.', screen: 'board',
      lines: [['col', 'Todo', []], ['col', 'In Progress', ['web #35 Show the stock']], ['col', 'Done', ['server #58 Send the stock']]]},
  ],
  result: 'Two queues share one place. The laptop stays quiet, and both repositories get finished.',
  commands: ['cx workflows supervise QUEUE --share-limit --across-repositories --max-active 1'],
  tips: ['The command also works for queues that run already. Use it once for each of them.', 'A new limit interrupts nothing. What works already ends its step first.'],
  links: [['WORKFLOWS.md#keep-a-queue-moving', 'Keep a queue moving'], ['WORKFLOWS.md#several-repositories', 'Several repositories']],
});
