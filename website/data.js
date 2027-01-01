// Sample data and texts for the demos. Every command exists in CX 2.7.2.
const DOCS = 'https://github.com/BenjaminHerrera/CX/blob/main/docs/';

const CONVERSATIONS = [
  {id:'ef29d762-0f2e-4b7a-afcb-26df9d0dbbc8', name:'Review the API error messages', cli:'claude', ago:7, project:'app', log:[['me','Are our API error messages clear enough?'],['ai','I read the 14 messages in src/errors.ts. Three of them hide the cause. I would name the missing field in each. Shall I change them?']]},
  {id:'1b6d1e02-7f43-4c0e-9d0b-5a0c2f7e1a11', name:'Write the release notes', cli:'claude', ago:12, project:'app', log:[['me','Write the release notes for 1.4.'],['ai','Done. They are in docs/release-1.4.md: two new features, one change and five fixes.']]},
  {id:'01a2ac46-51c7-7b10-9c3e-6f0d4d2b9a77', name:'Speed up the image search', cli:'codex', ago:31, project:'gallery', log:[['me','The image search takes four seconds. Find out why.'],['ai','The query reads every row. With an index on created_at it takes 80 ms on your test data.']]},
  {id:'01a2ab90-0d3b-7e52-b1ac-2c9e8f6a4410', name:'Add dark mode', cli:'codex', ago:58, project:'app', log:[['me','Add a dark mode that follows the system setting.'],['ai','I moved the colours into variables and added the dark values. The tests pass.']]},
  {id:'01a2a7f1-93ce-7a08-8f27-b6d0c1e35f02', name:'Fix the login timeout', cli:'codex', ago:140, project:'app', log:[['me','Users are logged out after ten minutes.'],['ai','The session was renewed only on page loads. Now each request renews it.']]},
  {id:'6d0f7c3e-2b1a-4f6e-8d5c-90ab12cd34ef', name:'Plan the database move', cli:'claude', ago:1500, project:'api', archived:true, log:[['me','How do we move to the new database without downtime?'],['ai','In four steps: copy, write to both, compare, switch.']]},
  {id:'3a6209af-6362-4caf-91c8-6a90d1beb832', name:'issue-20', cli:'codex', ago:44, project:'app', flow:true, log:[['ai','coordinator · review · completed · 0:03:43'],['ai','implementer · completed'],['ai','reviewer · completed'],['ai','Merged after 1 round. Issue #20 is closed.']]},
];

const OPTIONS = [
  {k:'agent', type:'select', label:'Assistant', values:['codex','claude']},
  {k:'account', type:'select', label:'Account', values:['personal','work']},
  {k:'dir', label:'Share another folder', small:'--add-dir ../shared', on:true},
  {k:'file', label:'Share a single file', small:'--add-file ~/notes.md'},
  {k:'ssh', label:'Connect a server', small:'--ssh my-server'},
  {k:'mount', label:'Browse the files on that server', small:'--ssh-mount, read-only by default', needs:'ssh'},
  {k:'hide', label:'Hide files of the project', small:'List them in .codexignore'},
  {k:'exec', label:'Run one task and exit', small:'exec "Run the tests"'},
];

const SCENES = [
  {name:'Answer a question', bar:'Claude Code · personal · app', pc:[['me','Add an export to the reports page.'],['ai','Which format should the export have?'],['ai','1. CSV   2. Excel   3. Both'],['dim','Answered in Discord: CSV'],['ai','I am adding a CSV export with the visible columns.']],
   chat:[['quiet','You wrote on your computer: Add an export to the reports page.'],['bot','Which format should the export have?',['CSV','Excel','Both']],['you','CSV'],['quiet','Working · Editing reports.ts']], note:'The conversation is open on both. Answer on either device, and the first answer counts.'},
  {name:'Take over on the phone', bar:'PHONE', grey:true, pc:[['big','PHONE'],['dim','This conversation continues on your phone.'],['dim','Press Enter to return here.']],
   chat:[['quiet','Joined the open Claude Code session.',['Take over']],['you','I have to leave. Finish the export and tell me what is left.'],['bot','The export works. The empty report still needs a message. Shall I write one?'],['you','Yes']], note:'Your files, accounts and assistants stay on your computer. An SSH connection stays open as well.'},
  {name:'Get a file', bar:'Codex · personal · gallery', pc:[['me','Plot the response times of this week.'],['ai','The slow hour is Tuesday at 9. The plot is in out/plot.png.']],
   chat:[['you','Plot the response times of this week and send me the picture.'],['bot','The slow hour is Tuesday at 9.',null,'plot']], note:'Pictures, PDFs and logs, up to 10 files in a reply. CX holds back a file in which it finds a password, key or token.'},
  {name:'Repeat a request', bar:'Codex · work · my-cluster', pc:[['dim','8:00  Timer: Check whether the training is done'],['ai','NOTHING NEW'],['dim','9:00  Timer: Check whether the training is done'],['ai','The training is done. The best accuracy is 91.4 %.']],
   chat:[['you','/timer when: every hour text: Check whether the training is done'],['quiet','8:00 · NOTHING NEW'],['bot','The training is done. The best accuracy is 91.4 %.']], note:'A timer works with your project, tools and SSH connection. It never interrupts and never piles up.'},
  {name:'See what still runs', bar:'Claude Code · personal · app', pc:[['ai','The build runs in the background. I will look at the result when it is done.'],['dim','2 background tasks']],
   chat:[['bot','The build runs in the background. I will look at the result when it is done.'],['quiet','Still running in the background\n• Wait for the build · started 3 minutes ago\n• Review the code · started 1 minute ago\nContext 122k of 1M (12%) · 5-hour limit 94% left, resets 4:10 AM · weekly limit 85% left']], note:'One silent note at the end of the channel shows running work, how full the conversation is and what is left of your limits.'},
];

const ISSUES = [
  [31,'Rename the config file',[]],[32,'Read settings from the new file',[31]],[33,'Show a setting page',[32]],[34,'Add a CSV export',[]],[35,'Export the visible columns',[34]],[36,'Fix the empty report',[]],
  [37,'Translate the report page',[36]],[38,'Speed up the search',[]],[39,'Test the search with 1M rows',[38]],[40,'Update the handbook',[33,35]],
];
const PATH = [['Plan','A coordinator reads the issue and posts its plan.'],['Work','An implementer changes a separate copy and opens a draft.'],['Review','A reviewer with fresh eyes tests it. Problems go back.'],['Merge','After your checks pass, CX merges and closes the issue.']];

const SCREENS = [
  {name:'Server', key:'Ctrl-] r', bar:'SSH · my-cluster', color:'green', lines:[['dim','alex@my-cluster password: (you type it here, never in the chat)'],['dim','Verification code:'],['g','alex@login1:/remote/projects/app$'],['ai','The assistant and you share this shell. Folder changes and loaded modules stay.']]},
  {name:'Assistant', key:'Ctrl-] c', bar:'Codex · work · app', color:'blue', lines:[['me','Check the Git status on the server and run the short test.'],['dim','ssh_exec  git status --short && python test_short.py'],['dim','ssh_poll  exit code 0'],['ai','Two files are changed. The short test passed in 41 seconds.']]},
  {name:'GPU allocation', key:'Slurm', bar:'Codex · work · app', color:'blue', lines:[['me','Run gpu --time=01:00:00. When it is ready, run the training test.'],['dim','ssh_interactive_start  gpu --time=01:00:00'],['dim','Job 48213 is ready'],['dim','ssh_interactive_exec  hostname && python train.py --test'],['ai','The test ran on gpu-node-07 and needs 11 GB of memory. The allocation is still open.']]},
];
const SERVER_FACTS = [['Your login stays yours','CX uses the alias, keys, jump hosts and agent from your SSH configuration. Keys never enter the container.'],['Browse files directly','With --ssh-mount, the remote folder appears at /workspace/remote. It is read-only unless you choose rw.'],['No blind repeats','If a connection breaks, the result of a command can be unknown. CX says so and does not run it again by itself.']];

const WATCHES = [
  {name:'Pull request and CI', cmd:'cx-watch github --repo OWNER/REPO --pr 42 --until-ci done', log:[['9:02','Baseline','PR 42 is open, CI is running'],['9:09','New comment','“Please rename this function”'],['9:14','CI finished','success, 1/1 checks',1]]},
  {name:'File on a server', cmd:"cx-watch file --host my-server --path /remote/project/results.json --until-match '^exists '", log:[['14:00','Baseline','missing /remote/project/results.json'],['16:37','File appeared','exists /remote/project/results.json',1]]},
  {name:'Lines in a log', cmd:"cx-watch file --path /workspace/main/build.log --grep 'ERROR|DONE'", log:[['11:20','Baseline','the file exists'],['11:26','New line','ERROR  missing module “sharp”',1]]},
  {name:'Output of a command', cmd:"cx-watch remote --host my-server --cmd 'squeue --me' --alert-after 600", log:[['8:00','Baseline','48213  PENDING'],['8:42','Output changed','48213  RUNNING'],['10:05','Still failing','no answer from the server for 10 minutes',1]]},
];

const TOOLS = [
  {h:'Tools that stay installed', p:'Each project has its own environments. Install once, and the next session finds them. All projects can read shared environments and use one cache for pip, uv, npm, Yarn and conda.', c:'micromamba create -y -n tools -c conda-forge python=3.12\ncx-env use tools'},
  {h:'One login for each purpose', p:'Keep personal and work accounts apart, each with its own settings. Accounts of the same assistant share their conversations, so you can continue one with another account.', c:'cx accounts add --agent claude --account work --auth subscription\ncx accounts list'},
  {h:'Your earlier conversations', p:'Copy them from your normal Codex or Claude installation. The originals do not change, and logins are not copied. Look at the preview first.', c:'node ~/.local/share/cx/program/bin/cx-import-sessions.mjs --dry-run'},
  {h:'Tasks in scripts', p:'Run a single task without the menu, for example from cron or a Makefile. CX never switches to another account by itself.', c:'cx accounts default --agent codex --account personal\ncx . exec "Run the tests"'},
];

// Area, feature, command, explanation, page of the handbook
const FEATURES = [
  ['Start','Open a project','cx ~/projects/app','Choose an account, then a conversation','USAGE.md#start-a-session'],
  ['Start','Run one task','cx . exec "Run the tests"','Runs it, prints the answer and exits','USAGE.md#run-one-task'],
  ['Start','Share a folder or file','cx . --add-dir ../shared --add-file ~/notes.md','They appear in /workspace/cx-external','WORKSPACES.md'],
  ['Start','Hide files','.codexignore','Listed paths look empty to the assistant','WORKSPACES.md'],
  ['Start','Trust a project','Asked once per folder','Before Claude loads its skills and settings','WORKSPACES.md#trust-a-project'],
  ['Start','Open a shell','cx --shell','The container without an assistant','USAGE.md#open-a-shell'],
  ['Start','Check the installation','cx --doctor','Names what is missing','USAGE.md#check-the-installation'],
  ['Start','Test both providers','cx test_connection','Checks that Codex and Claude can be reached','USAGE.md#test-both-provider-connections'],
  ['Conversations','Open the menu','Ctrl-] s','Codex and Claude together, from every project','SESSIONS.md'],
  ['Conversations','Search and filter','/  and  Tab','By name, project, assistant, ID and status','SESSIONS.md'],
  ['Conversations','Rename, archive, delete','r  a  d','Archived conversations can be restored with u','SESSIONS.md'],
  ['Conversations','Switch without losing your draft','Enter on another row','The first assistant keeps running in the background','SESSIONS.md'],
  ['Conversations','Continue with another account','cx sessions select .','Accounts of one assistant share conversations','ACCOUNTS.md'],
  ['Conversations','Import old conversations','cx-import-sessions.mjs','Copies them and leaves the originals alone','IMPORTING.md'],
  ['Conversations','Help on any screen','Ctrl-] ?','Every shortcut, also during a login','USAGE.md#keyboard-shortcuts'],
  ['Phone','Connect your own bot','cx discord setup','Private, and it answers only you','DISCORD.md'],
  ['Phone','Choose the projects','cx discord add ~/projects/my-app','Discord reaches only these','DISCORD.md'],
  ['Phone','Join an open session','Write in its channel','Works with Codex and Claude Code. Your draft stays','DISCORD.md'],
  ['Phone','Take over and return','Take over  /  Enter','Switch between phone and computer','DISCORD.md'],
  ['Phone','Files in both directions','“Send me the plot as PNG”','10 files in a reply, 10 MB each','DISCORD.md#files'],
  ['Phone','Timers','/timer when: 30m text: …','Intervals, times and weekdays','DISCORD.md#timers'],
  ['Phone','Running work and limits','/status','Also as one silent note in the channel','DISCORD.md#background-work-and-usage'],
  ['Phone','Update CX','/update','Shows the newest version, and installs it after a tap','UPGRADING.md#update-from-discord'],
  ['Phone','Change the model','/model','For this conversation, with its effort level','DISCORD.md'],
  ['Phone','Start an issue','/workflow 42','One card shows its state','DISCORD.md'],
  ['Phone','Start with your computer','cx discord enable','Runs as a service of your user','DISCORD.md'],
  ['Issues','Implement an issue','cx workflows issue 42 --authorize','Plan, work, review, merge and close','WORKFLOWS.md'],
  ['Issues','Several issues','cx workflows issues 42 43 44 --parallel --max 2 --authorize','Up to 100. Dependencies are respected','WORKFLOWS.md#run-several-issues'],
  ['Issues','A project board without you','cx workflows supervise --board URL --decide --authorize','New cards join, and CX moves the cards','WORKFLOWS.md#keep-a-queue-moving'],
  ['Issues','Only plan, or stop earlier','--dry-run  or  --stop-at draft-pr','You merge yourself','WORKFLOWS.md'],
  ['Issues','Answer a question','cx workflows answer ID --text ANSWER --authorize','Or with the Answer button in Discord','WORKFLOWS.md#answer-a-question'],
  ['Issues','Your own rules','--policy queue.toml','Answers and guidance for a queue','WORKFLOWS-REFERENCE.md#supervision'],
  ['Issues','Keep heavy work apart','--exclusive 41,42','Never two load tests at the same time','WORKFLOWS.md'],
  ['Issues','Follow the work','cx workflows watch','Live view. q exits','WORKFLOWS.md#follow-progress'],
  ['Issues','Recover after an interruption','cx workflows recover ID --reconciled','Keeps commits and never repeats an unknown write','WORKFLOWS.md#explicit-recovery-and-storage'],
  ['Issues','Stop leftover processes','cx workflows leftovers ID --stop --authorize','For example a test database','WORKFLOWS-REFERENCE.md#leftover-processes'],
  ['Servers','Connect a server','cx . --ssh my-server --remote-dir /remote/app','You log in yourself','SSH.md'],
  ['Servers','Browse remote files','--ssh-mount','At /workspace/remote, read-only by default','SSH.md'],
  ['Servers','Move between screens','Ctrl-] r  and  Ctrl-] c','Green for the server, blue for the assistant','SSH.md'],
  ['Servers','CPU and GPU allocations','cx --setup-slurm my-cluster --shared-dir DIR','Commands run inside your Slurm job','SLURM.md'],
  ['Watching','Pull requests and CI','cx-watch github --repo OWNER/REPO --pr 42','Commits, comments, reviews and checks','WATCH.md'],
  ['Watching','Files and logs','cx-watch file --path FILE','Local or on a server','WATCH.md'],
  ['Watching','Commands','cx-watch local --cmd COMMAND','Reports when the output changes','WATCH.md'],
  ['Watching','Lasting failures','--alert-after 600','So that a broken check does not look healthy','WATCH.md'],
  ['Tools','Environments','cx-env use tools','Stay between sessions, one set per project','USAGE.md'],
  ['Tools','Shared environments','cx-env use @shared/tools','Readable by all projects','USAGE.md#shared-environments'],
  ['Tools','Download cache','cx cache path','For pip, uv, npm, Yarn, Micromamba and conda','USAGE.md'],
  ['Tools','GitHub inside CX','CX_GH_TOKEN_FILE','Gives gh and the workflows your token file','ACCOUNTS.md#github-cli-access'],
  ['Accounts','Add and choose accounts','cx accounts add','Subscription or API key, for each assistant','ACCOUNTS.md'],
  ['Accounts','Account for scripts','cx accounts default','CX never switches by itself','ACCOUNTS.md'],
  ['Install','Portable edition','./cx --build','Everything in one folder','INSTALL.md'],
  ['Install','Upgrade','./install.sh','Keeps accounts, conversations and tools','UPGRADING.md'],
];
