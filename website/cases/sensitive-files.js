addCase({
  slug: 'sensitive-files', title: 'Decide about sensitive files yourself', area: 'Issues', minutes: 3,
  situation: 'A sign-in error tells people to try again even when they left the email field blank. You own my-app and know where the message lives.',
  steps: [
    {title: 'Read the issue', text: 'The message lives in src/auth/login.js. CX treats the word auth in the path as sensitive, even for a small wording change.', screen: 'github',
      lines: [['title', '#42 Explain why sign-in failed'], ['comment', 'Issue description', 'When the email field is empty, show “Enter your email” instead of “Try again”. Add a test for this case.']]},
    {title: 'Approve one file at launch', text: 'Only you as the owner can approve a sensitive path. Start a new issue workflow from the project folder. Give the exact path from the root of the repository.', screen: 'terminal', bar: 'Your computer · my-app',
      lines: [['cmd', 'cx workflows issue 42 --approve-sensitive-path src/auth/login.js --authorize']]},
    {title: 'Check the plan on the issue', text: 'Look for the exact file you approved in the plan CX posts on the issue. You can also check the workflow status or report.', screen: 'github',
      lines: [['title', '#42 Explain why sign-in failed'], ['comment', 'CX plan', 'Update the empty email message and test it.'], ['comment', 'Approved sensitive paths', 'src/auth/login.js']]},
    {title: 'See why CX stops before pushing', text: 'The test file also has auth in its path. You approved only login.js, so CX stops before pushing either change. Review the test before deciding whether to approve it.', screen: 'files',
      lines: [['dir', 'src/auth/', 'Workflow worktree'], ['file', 'login.js', 'Changed the message'], ['file', 'login.test.js', 'Added a test for an empty email']]},
  ],
  result: 'Both changes stay in the workflow worktree. The test file needs its own approval, even though it sits next to the file you approved.',
  commands: ['cx workflows issue 42 --approve-sensitive-path src/auth/login.js --authorize'],
  tips: ['For a new issue, repeat --approve-sensitive-path for each file you approve.', 'For a stopped workflow, revise the brief. List each exact path in approvedSensitivePaths, including earlier approvals you want to keep.'],
  links: [['WORKFLOWS-REFERENCE.md#sensitive-paths', 'Sensitive paths'], ['WORKFLOWS.md#answer-a-question', 'Revise a brief']],
});
