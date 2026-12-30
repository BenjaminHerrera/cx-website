addCase({
  slug: 'plot-to-the-phone', title: 'Get a plot on your phone', area: 'Phone', minutes: 2,
  situation: 'You want to show your walking group last week’s distances on your phone. Your project already has a conversation channel in Discord.',
  steps: [
    {title: 'Prepare a copy before you leave', text: 'The walking log includes home addresses. Save a copy with just the days and distances in your project.', screen: 'files', bar: 'my-project',
      lines: [['dir', 'my-project/', 'Walking group'], ['file', 'walks.csv', 'Day, distance in km']]},
    {title: 'Ask for a PNG', text: 'On your phone, open the conversation channel and ask for the image.', screen: 'discord', bar: 'weekly-walks',
      lines: [['you', 'Use walks.csv to make a bar plot of kilometres by day. Send me just the plot as a PNG.']]},
    {title: 'The assistant saves the plot', text: 'The assistant saves the image in the project and adds [[file: out/walks.png]] on its own line in the reply.', screen: 'files', bar: 'my-project',
      lines: [['file', 'walks.csv', 'Daily distances'], ['dir', 'out/', 'Plots'], ['file', 'walks.png', '42 KB']]},
    {title: 'Open the attachment', text: 'The bot replaces the file marker with the attachment. Tap the PNG in Discord to see the bars. If CX refuses a file, the channel tells you why.', screen: 'discord', bar: 'weekly-walks',
      lines: [['bot', 'Saturday was the longest walk at 8 km.'], ['bot', 'Attachment: walks.png (42 KB)']]},
  ],
  result: 'You can show the group the weekly plot on your phone. The log with the starting addresses stays on your computer.',
  commands: ['cx discord setup', 'cx discord start'],
  tips: [
    'CX can send files from the project, folders you added to the session, a mounted remote folder or /tmp. It refuses links that lead outside these locations.',
    'CX refuses its token and account files, files with names that suggest keys or passwords (.env or *.pem), and files containing known secrets or text that looks like a token.',
    'Discord stores sent files. Secret checks can miss sensitive information. Leave private details out of the data and the plot labels.',
  ],
  links: [['DISCORD.md#files', 'Sending files in Discord']],
});
