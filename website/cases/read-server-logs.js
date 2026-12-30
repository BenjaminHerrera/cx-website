addCase({
  slug: 'read-server-logs', title: 'Read server logs like local files', area: 'Servers', minutes: 3,
  situation: 'A report export failed at 09:14. The error page gave you request ID req-4821. The logs are on my-server.',
  steps: [
    {title: 'Mount the log folder', text: 'Start CX with the full path to the logs on the server. --ssh-mount makes the folder read-only by default. Sign in on the SSH screen.', screen: 'terminal', bar: 'Your computer',
      lines: [['cmd', 'cx ~/projects/my-app --ssh my-server --remote-dir /var/log/my-app --ssh-mount']]},
    {title: 'Find the logs in CX', text: 'The assistant can read the files in /workspace/remote like local files. Your project has its own folder.', screen: 'files',
      lines: [['dir', '/workspace/main/', 'Your local project'], ['dir', '/workspace/remote/', '/var/log/my-app on my-server'], ['file', 'access.log', 'Web requests'], ['file', 'app.log', 'Application events']]},
    {title: 'Search for the request ID', text: 'Other exports ran in the same minute. Use the ID to find the right one.', screen: 'terminal', bar: 'Codex · my-app',
      lines: [['me', 'Search /workspace/remote/app.log for req-4821. Show me the matching line.'], ['ai', '2026-06-12T09:14:08Z ERROR req-4821 export failed: permission denied opening /reports/june.csv for writing']]},
    {title: 'Read the error', text: 'The request ID and time match the failed export. Ask what the error tells you before changing anything.', screen: 'terminal', bar: 'Codex · my-app',
      lines: [['me', 'Did the export fail while reading the data or saving the report?'], ['ai', 'The app tried to open /reports/june.csv to save the report. The server denied access. The log does not say which permission was missing.']]},
  ],
  result: 'You traced request req-4821 to a file access error. Next, check whether the app can write to /reports/june.csv.',
  commands: ['cx ~/projects/my-app --ssh my-server --remote-dir /var/log/my-app --ssh-mount'],
  tips: ['The mount is read-only, but the assistant can still change files through remote shell commands.', 'You need SSHFS and FUSE on your computer and SFTP on the server.', 'Mount only the folder you need. .codexignore does not hide files on the mount.'],
  links: [['SSH.md', 'Server files over SSH'], ['WORKSPACES.md', 'Folders in CX']],
});
