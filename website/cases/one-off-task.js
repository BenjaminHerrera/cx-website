addCase({
  slug: 'one-off-task', title: 'Run your project tests every night', area: 'Everyday', minutes: 5,
  situation: 'You changed how my-app calculates discounts. You want a test report waiting for you each morning. You already signed in to Codex with your personal account.',
  steps: [
    {title: 'Save a default for scripts', text: 'Choose the account CX should use when nobody is there to pick one. Then find the full path to CX for the nightly job.', screen: 'terminal', bar: 'Your computer',
      lines: [['cmd', 'cx accounts default --agent codex --account personal'], ['cmd', 'command -v cx'], ['out', '/home/user/.local/bin/cx']]},
    {title: 'Set a time for the tests', text: 'Open your cron schedule and add this line. Use your own paths. At 2 AM each night, cron sends the output to a file in your home folder.', screen: 'terminal', bar: 'Your computer',
      lines: [['cmd', 'crontab -e'], ['out', '0 2 * * * /home/user/.local/bin/cx /home/user/projects/my-app exec "Run npm test once. Report the counts and explain any failures. Do not edit files." > /home/user/nightly.log 2>&1']]},
    {title: 'Find the morning report', text: 'The job uses your saved personal account. With exec, CX runs one task without a menu and exits. Look for nightly.log next to your projects folder.', screen: 'files',
      lines: [['dir', '/home/user/', 'Home'], ['dir', 'projects/', 'Contains my-app'], ['file', 'nightly.log', 'Updated at 2:03 AM']]},
    {title: 'Read the test results', text: 'Check the counts and the failing example. The cart still charges full price when the discount is 10%.', screen: 'terminal', bar: 'Your computer · 8:00 AM',
      lines: [['cmd', 'tail ~/nightly.log'], ['out', 'npm test finished. 23 passed, 1 failed.'], ['out', 'cart.test.js: A 10% discount on $50 should give $45. The cart returned $50.']]},
  ],
  result: 'You know which test to run again while you fix the discount. The same job runs again tonight.',
  commands: ['cx accounts default --agent codex --account personal', 'cx ~/projects/my-app exec "Run npm test once. Report the counts and explain any failures. Do not edit files." > ~/nightly.log 2>&1'],
  tips: ['CX returns the exit status of the Codex CLI. A zero means Codex finished successfully. Tests can still fail, so read the report.', 'The > in the cron line replaces the log each night. Copy it before the next run if you need to keep it.'],
  links: [['ACCOUNTS.md#selection-and-automation', 'Choose an account for scripts'], ['USAGE.md#run-one-task', 'Run one task']],
});
