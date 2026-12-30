addCase({
  slug: 'enough-left', title: 'See whether your limits are enough', area: 'Phone', minutes: 2,
  situation: 'It is 3:45 PM. You want to review every page in my-app before a release. Should you start that long review now or wait for your account limits to reset?',
  steps: [
    {title: 'Start the build at your desk', text: 'You use a Codex subscription and already have Discord set up. Leave the terminal open so you can check the build from your phone.', screen: 'terminal', bar: 'Codex · personal · my-app',
      lines: [['me', 'Build my-app in the background. Hold off on the review.'], ['ai', 'The build is running. I have not started the review.']]},
    {title: 'Read the silent note after the reply', text: 'In the Discord channel, ask about the build. The note below the reply shows that this conversation uses 12% of the available context.', screen: 'discord', bar: 'build-my-app',
      lines: [['you', 'How far along is the build?'], ['bot', 'The app compiled. The build is still preparing the images.'], ['quiet', '🔄 Still running in the background\n• Build my-app · started 3 minutes ago\n📊 Context 120k of 1M (12%) · ⚠️ 5-hour limit 20% left, resets 4:10 PM · weekly limit 85% left, resets January 3']]},
    {title: 'Check the account with /status', text: 'Send /status to see running work and account usage. Both limit percentages show what remains. You have 20% of the five-hour allowance left and 85% of the weekly allowance.', screen: 'discord', bar: 'build-my-app',
      lines: [['you', '/status'], ['bot', 'Running · Build my-app\nCodex · personal\n⚠️ 5-hour limit 20% left, resets 4:10 PM\nWeekly limit 85% left, resets January 3']]},
    {title: 'Wait for the five-hour reset', text: 'CX marks a limit with ⚠️ when 25% or less remains. Only the five-hour limit has a warning. It resets in 25 minutes, so you decide to wait.', screen: 'discord', bar: 'build-my-app',
      lines: [['you', 'Let the build finish. I will ask for the page review after 4:10 PM.'], ['bot', 'I will leave the build running and wait for your message.']]},
  ],
  result: 'The build can finish while you wait. After 4:10 PM, you can check /status again before asking for the review.',
  commands: ['/status'],
  tips: ['CX moves the silent note to the end of the channel instead of adding a new one after each reply.', 'Accounts that use an API key have no five-hour or weekly limits.'],
  links: [['DISCORD.md#background-work-and-usage', 'Background Work and Usage']],
});
