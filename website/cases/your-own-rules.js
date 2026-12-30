addCase({
  slug: 'your-own-rules', title: 'Give a queue your own rules', area: 'Automation', minutes: 5,
  situation: 'You have two report issues in my-app. You want both to follow the project plan. You already know the sales export should use CSV.',
  steps: [
    {title: 'Check the issue numbers', text: 'The sales export is #41. You want your format choice to apply only to that issue.', screen: 'github', bar: 'my-app · Issues',
      lines: [['title', '#41 Add a sales export'], ['title', '#42 Add a date filter to reports']]},
    {title: 'Save your policy in ~/queue.toml', text: 'Use guidance to give the assistant context for its decisions. Under [[answers]], give CX the issue number, words to look for and your exact answer.', screen: 'terminal', bar: 'Your computer',
      lines: [['cmd', 'cat ~/queue.toml'], ['out', 'guidance = "Follow docs/PLAN.md. Prefer existing tools."'], ['out', '[[answers]]'], ['out', 'issues = [41]'], ['out', 'match = "export format"'], ['out', 'answer = "Use CSV for the sales export."']]},
    {title: 'Start the queue', text: 'Run this from my-app. The --policy option loads your file. With --decide, an assistant uses your guidance for ordinary questions the rule leaves open.', screen: 'terminal', bar: 'Your computer · my-app',
      lines: [['cmd', 'cx workflows supervise 41 42 --policy ~/queue.toml --decide --authorize']]},
    {title: 'See the answer on the issue card', text: 'The question is about #41 and contains “export format”. CX gives your saved answer and checks that work continues. You get no separate alert for this question.', screen: 'discord', bar: '🔒-workflows',
      lines: [['bot', '#41 Add a sales export'], ['quiet', 'Which export format should we use for sales?'], ['quiet', 'Use CSV for the sales export.']]},
  ],
  result: 'The sales export can go ahead with CSV. The assistant can still use your project plan to decide how the date filter should work.',
  commands: ['cx workflows supervise 41 42 --policy ~/queue.toml --decide --authorize'],
  tips: ['The match field is a regular expression. It ignores case, but “Which file type?” would miss this rule.', 'A rule with match can answer up to two questions per issue. A rule with only issues answers one, whatever the wording.', 'CX copies the policy at startup. Editing the file later has no effect on this queue.'],
  links: [['WORKFLOWS.md#keep-a-queue-moving', 'Keep a Queue Moving'], ['WORKFLOWS-REFERENCE.md#supervision', 'Policy settings']],
});
