addCase({
  slug: 'send-a-log', title: 'Send an error log from the train', area: 'Phone', minutes: 2,
  situation: 'You are on the train when a sales report fails to export. You have the error log on your phone and an open CX conversation in Discord.',
  steps: [
    {title: 'Find the latest log', text: 'Open Downloads on your phone. The export failed at 8:15, so look for the file from that time.', screen: 'files',
      lines: [['dir', 'Downloads'], ['file', 'export-0815.txt', '8:15 AM · 2 KB'], ['file', 'export-0700.txt', '7:00 AM · 3 KB']]},
    {title: 'Check the last few lines', text: 'Open export-0815.txt. The report loaded, but something went wrong when the app tried to save it.', screen: 'files',
      lines: [['dir', 'export-0815.txt'], ['file', '08:15:01 INFO Loaded 240 rows'], ['file', '08:15:02 INFO Writing sales.csv'], ['file', '08:15:02 ERROR ENOSPC: No space left on device']]},
    {title: 'Attach the log to your question', text: 'In your Discord conversation channel, attach export-0815.txt from Downloads. Type your question and send both together. The text in the file becomes part of your message.', screen: 'discord', bar: 'sales-report',
      lines: [['you', 'Why did the export fail after loading all 240 rows?\nexport-0815.txt · 2 KB']]},
    {title: 'Read the reply', text: 'The assistant points to the error code and tells you where to check for free space.', screen: 'discord', bar: 'sales-report',
      lines: [['you', 'Why did the export fail after loading all 240 rows?\nexport-0815.txt · 2 KB'], ['bot', 'The app read all 240 rows. It ran out of space while writing sales.csv. That is what ENOSPC means. Check the drive where the app saves reports.']]},
  ],
  result: 'You know where the export stopped and which drive to check before you try again.',
  commands: ['cx discord setup', 'cx discord add ~/projects/my-app', 'cx discord start'],
  tips: ['Text files can be up to 512 KB. For a larger log, save the error and the lines around it in a smaller text file.', 'Discord stores the file. Remove passwords and tokens before you send it.'],
  links: [['DISCORD.md', 'CX on Your Phone']],
});
