/* ═══════════════════════════════════════════
   inBeta — Shared Article Data
   ═══════════════════════════════════════════ */
'use strict';

const ARTICLES = [
  {
    id: 1,
    title: "Building a Zettelkasten with Plain Text Files",
    date: "2025-03-14", dateStr: "March 14, 2025",
    category: "notes", readTime: "5 min read",
    excerpt: "After years of wrestling with fancy note-taking apps, I moved everything into Markdown files managed by a single shell script. Here's the system that finally stuck.",
    tags: ["productivity","tools","notes","plaintext"],
    content: `<p>I've tried everything. Notion, Obsidian, Roam, Bear, Apple Notes, a custom SQLite database. Each one taught me something, and each one eventually got in the way.</p>

<p>The problem is never the tool itself — it's the gap between the tool's mental model and your own. Every app has opinions about structure, hierarchy, and linking. When those opinions clash with how you actually think, you spend more energy managing the system than using it.</p>

<h2>The Setup</h2>

<p>Everything lives in <code>~/notes/</code>. Each note is a <code>.md</code> file named with a timestamp prefix: <code>20250112-borrow-checker.md</code>. No folders. No hierarchy. Just a flat pile of timestamped files.</p>

<p>A single shell script — 40 lines — handles everything:</p>
<ul>
  <li><strong>n new</strong> — opens a new note in <code>$EDITOR</code> with a timestamp filename and blank template</li>
  <li><strong>n search "query"</strong> — greps across all notes, shows filenames + matching lines</li>
  <li><strong>n today</strong> — lists everything created or modified today</li>
  <li><strong>n tag productivity</strong> — finds notes containing <code>#productivity</code></li>
</ul>

<h2>Why It Stuck</h2>

<p>Plain text survives everything. No app updates, no format migrations, no vendor lock-in. A note I write today will be readable in 30 years. Git handles versioning. <code>grep</code> handles search. <code>fzf</code> handles fuzzy finding. The tools I already know become the interface.</p>

<p>The other thing: friction is a feature. When opening a new note requires three menu clicks and a template selection dialogue, you open fewer notes. When it's <code>n new</code> and you're in your editor in under a second, you capture more.</p>

<h2>What I Gave Up</h2>

<p>Pretty graphs of linked notes. Mobile sync (I use Working Copy + iSH for this). Fancy block editors. If those matter to you, this system isn't for you. But if you mostly write at a desk and think in prose, the tradeoff is worth it.</p>

<p>The script is on GitHub if you want the starting point. Steal it, modify it, ignore it. The point isn't the script — it's owning the system.</p>`
  },
  {
    id: 2,
    title: "Why Every Developer Should Learn AWK",
    date: "2025-03-02", dateStr: "March 2, 2025",
    category: "tutorial", readTime: "11 min read",
    excerpt: "AWK is a 50-year-old text-processing language that still ships on every Unix system. Learn its three-part rule model and stop reaching for Python just to count CSV columns.",
    tags: ["awk","shell","unix","tutorial"],
    content: `<p>AWK is not retro. AWK is efficient. It's been shipping on every Unix and Linux system since 1977, which means if you can write it, it runs everywhere — no interpreter to install, no virtualenv to activate, no <code>pip install</code> to run.</p>

<p>More importantly: it's the right tool for a specific and common class of problem. That class is: <em>do something to every line of text that matches a pattern</em>.</p>

<h2>The Three-Part Rule</h2>

<p>Every AWK program is a sequence of rules. Each rule has the shape:</p>

<pre><code>pattern { action }</code></pre>

<p>AWK reads your input line by line. For each line, it checks every rule. If the pattern matches, it runs the action. If there's no pattern, the action always runs. If there's no action, it prints the line.</p>

<p>That's the whole mental model. Everything else is detail.</p>

<h2>Three Examples That Cover 80% of Use Cases</h2>

<p><strong>Print the third column of a CSV:</strong></p>
<pre><code>awk -F',' '{ print $3 }' data.csv</code></pre>

<p><strong>Sum a column of numbers:</strong></p>
<pre><code>awk '{ sum += $1 } END { print sum }' numbers.txt</code></pre>

<p><strong>Filter lines where column 2 is greater than 100:</strong></p>
<pre><code>awk '$2 > 100' data.txt</code></pre>

<h2>The Part Most Tutorials Skip</h2>

<p>AWK has <code>BEGIN</code> and <code>END</code> blocks. <code>BEGIN</code> runs before any input is read — useful for printing headers or initialising variables. <code>END</code> runs after all input — useful for printing totals or summaries.</p>

<p>Combine them and you have a complete data pipeline in one line that runs anywhere.</p>

<p>Learn the three-part rule. The rest follows naturally.</p>`
  },
  {
    id: 3,
    title: "The Paradox of Optimised Slowness",
    date: "2025-02-22", dateStr: "February 22, 2025",
    category: "essay", readTime: "8 min read",
    excerpt: "Removing friction from creative work often removes the resistance that made the work meaningful. A case against the second-brain productivity cult.",
    tags: ["productivity","creativity","philosophy"],
    content: `<p>There's a particular kind of productivity content that has taken over developer Twitter and YouTube. The formula is consistent: person discovers they are drowning in information, person builds elaborate capture-and-retrieval system, person reports feeling calmer and more productive, person makes content about the system.</p>

<p>I've built three of these systems. I've read the books, watched the videos, set up the templates. And I've noticed something that nobody in the community seems to want to say out loud: the systems often make you better at managing information and worse at thinking.</p>

<h2>Friction Has a Function</h2>

<p>When you struggle to remember something, the struggle is doing work. The effort of retrieval strengthens the memory. When you offload everything to an external system, you bypass that process entirely. You trade depth of understanding for breadth of capture.</p>

<p>This is fine for reference material — phone numbers, addresses, boilerplate code. It's less fine for ideas you're trying to actually understand and build on. There's a reason the best mathematicians don't take notes during proofs: they let the difficulty of holding things in working memory do its job.</p>

<h2>The Productivity Trap</h2>

<p>The second-brain crowd will tell you that offloading frees your mind for higher-order thinking. Sometimes this is true. But more often, what you're freeing your mind from is the discomfort of not yet understanding something — and that discomfort is where the understanding eventually comes from.</p>

<p>I'm not arguing against notes. I take notes constantly. I'm arguing against the belief that optimising the system is itself a form of intellectual work. It isn't. It's administration. And administration, done compulsively, is procrastination with better aesthetics.</p>

<p>The question to ask isn't "how do I capture this more efficiently?" It's "do I actually understand this yet?" Those are very different questions, and the second-brain industry has very little interest in the second one.</p>`
  },
  {
    id: 4,
    title: "CSS Grid Mental Models You Actually Need",
    date: "2025-02-12", dateStr: "February 12, 2025",
    category: "tutorial", readTime: "9 min read",
    excerpt: "Most Grid tutorials throw all 18 properties at you at once. This one starts with two concepts — tracks and placement — and builds everything else from there.",
    tags: ["css","web","frontend","tutorial"],
    content: `<p>CSS Grid has 18 properties. Most tutorials introduce all of them in the first three paragraphs, at which point your eyes glaze over and you go back to using flexbox for everything.</p>

<p>There's a better order. Learn two concepts first, get comfortable, then learn the rest as you need them.</p>

<h2>Concept 1: Tracks</h2>

<p>A grid is made of columns and rows. CSS calls these <em>tracks</em>. You define them on the container:</p>

<pre><code>.grid {
  display: grid;
  grid-template-columns: 200px 1fr 1fr;
  grid-template-rows: auto;
}</code></pre>

<p>This creates three columns: one fixed at 200px, two that split the remaining space equally. The <code>fr</code> unit means "fraction of available space." That's all you need to know to build a sidebar layout.</p>

<h2>Concept 2: Placement</h2>

<p>By default, Grid places items automatically — left to right, top to bottom, one per cell. This handles 80% of cases. For the other 20%, you place items explicitly:</p>

<pre><code>.hero {
  grid-column: 1 / -1; /* span all columns */
  grid-row: 1 / 3;     /* span rows 1 and 2 */
}</code></pre>

<p>The <code>-1</code> means "the last line." So <code>1 / -1</code> means "from the first line to the last" — a full-width span, regardless of how many columns you have.</p>

<h2>That's the Foundation</h2>

<p>Tracks define the structure. Placement puts things in it. Every other Grid property — <code>gap</code>, <code>align-items</code>, <code>minmax()</code>, <code>auto-fill</code>, named areas — is a refinement on these two ideas.</p>

<p>Start with tracks and placement. Reach for the rest when you feel the need.</p>`
  },
  {
    id: 5,
    title: "Reading List: Systems Thinking for Engineers",
    date: "2025-02-05", dateStr: "February 5, 2025",
    category: "notes", readTime: "4 min read",
    excerpt: "Six books that changed how I debug distributed systems and design APIs. Annotated with the specific idea I keep returning to from each.",
    tags: ["books","systems","engineering","notes"],
    content: `<p>These aren't ranked. They're the books I think about when debugging something that shouldn't be broken, or designing something that needs to not break.</p>

<h2>Thinking in Systems — Donella Meadows</h2>
<p>The idea I return to: <em>stocks and flows</em>. Most system failures are mismatches between how fast a stock depletes and how fast it refills. Applies to queues, caches, budgets, and team energy equally.</p>

<h2>The Art of Doing Science and Engineering — Richard Hamming</h2>
<p>The idea I return to: <em>you should be working on important problems</em>. Hamming's question — "what are the most important problems in your field, and why aren't you working on them?" — is uncomfortable in the best way.</p>

<h2>Designing Data-Intensive Applications — Martin Kleppmann</h2>
<p>The idea I return to: <em>the difference between durability and availability is a spectrum, not a binary</em>. Every distributed system makes a tradeoff. Knowing which tradeoff yours makes prevents a lot of surprises.</p>

<h2>A Philosophy of Software Design — John Ousterhout</h2>
<p>The idea I return to: <em>deep modules</em>. A good module has a simple interface and complex implementation. A bad module has a complex interface and simple implementation. Most codebases have too many of the latter.</p>

<h2>The Systems Bible — John Gall</h2>
<p>The idea I return to: <em>a complex system that works evolved from a simple system that worked</em>. This is why rewrites fail and why the right move is usually to add a small working thing to the existing working thing.</p>

<h2>An Introduction to General Systems Thinking — Gerald Weinberg</h2>
<p>The idea I return to: <em>the principle of indifference</em>. Laws of nature are the same everywhere. Your software systems aren't special. The failure modes have been seen before.</p>`
  },
  {
    id: 6,
    title: "On the Aesthetics of Error Messages",
    date: "2025-01-28", dateStr: "January 28, 2025",
    category: "essay", readTime: "6 min read",
    excerpt: "Good error messages are a form of care. They assume a confused human, not a broken machine. A tour through the best and worst of error UX in developer tooling.",
    tags: ["ux","developer-experience","writing"],
    content: `<p>I've been thinking about error messages lately. Specifically about the difference between an error message that makes you feel like the problem is your fault and one that makes you feel like the problem is solvable.</p>

<p>The gap between those two is entirely in the writing.</p>

<h2>What Bad Error Messages Have in Common</h2>

<p>They describe what happened to the machine, not what the human needs to do. They use internal identifiers the user has no way to know. They provide a code and assume you'll Google it. They blame: "Invalid input," "Permission denied," "Unknown error."</p>

<p>The worst ones are technically accurate and completely useless. "NullPointerException at line 847" is true. It is also, for the person staring at it at 11pm, worthless.</p>

<h2>What Good Error Messages Have in Common</h2>

<p>Elm's compiler is the canonical example. It says things like: "I noticed you wrote <code>lenght</code> — did you mean <code>length</code>? I have seen this happen a lot." It assumes good intent. It offers a next step. It doesn't make you feel stupid.</p>

<p>Rust's borrow checker errors took years to get right, but they're now remarkable: they show you the conflicting borrows with arrows, explain the rule being violated, and often suggest the fix in the same message.</p>

<h2>The Principle</h2>

<p>Good error messages are written by someone who has imagined a specific confused person reading them. Bad error messages are written by someone who has imagined no one.</p>

<p>The next time you write an error message, try to write it for the most stressed, least context-having version of the person who will see it. That's usually a future version of yourself at 11pm. Be kind to them.</p>`
  },
  {
    id: 7,
    title: "Setting Up a Self-Hosted RSS Reader in 30 Minutes",
    date: "2025-01-19", dateStr: "January 19, 2025",
    category: "tutorial", readTime: "10 min read",
    excerpt: "Miniflux on a $4 VPS, behind Caddy with automatic HTTPS. The complete walkthrough including the two config options the docs bury on page three.",
    tags: ["rss","self-hosting","linux","tutorial"],
    content: `<p>RSS is not dead. It's just been replaced, for most people, by algorithmic feeds that serve engagement over information. Taking your reading back into your own hands takes about 30 minutes and costs $4/month.</p>

<h2>What You Need</h2>
<ul>
  <li>A VPS — I use Hetzner's CX11 (2GB RAM, $4/mo). Any Ubuntu 22.04 box works.</li>
  <li>A domain name pointed at the server's IP.</li>
  <li>15 minutes.</li>
</ul>

<h2>Install Caddy</h2>
<pre><code>apt install -y debian-keyring debian-archive-keyring apt-transport-https
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
apt update && apt install caddy</code></pre>

<p>Caddy handles HTTPS automatically. No certbot, no renewal cron jobs. Edit <code>/etc/caddy/Caddyfile</code>:</p>

<pre><code>reader.yourdomain.com {
  reverse_proxy localhost:8080
}</code></pre>

<h2>Install Miniflux</h2>
<pre><code>curl -o /usr/local/bin/miniflux https://github.com/miniflux/v2/releases/latest/download/miniflux-linux-amd64
chmod +x /usr/local/bin/miniflux</code></pre>

<p>The two config options the docs bury: set <code>CLEANUP_FREQUENCY_HOURS=24</code> to avoid hammering feeds, and set <code>POLLING_FREQUENCY=60</code> (minutes) rather than the default 15. Your VPS will thank you.</p>

<h2>Run It</h2>

<p>Create a systemd service, enable it, start Caddy. You now have a private, fast, ad-free RSS reader that you own. Add feeds from sites you actually want to read. Unsubscribe from the algorithm.</p>`
  },
  {
    id: 8,
    title: "Notes on Learning Rust After a Decade of Python",
    date: "2025-01-10", dateStr: "January 10, 2025",
    category: "notes", readTime: "7 min read",
    excerpt: "The borrow checker is not the hard part. The hard part is unlearning the assumption that the garbage collector is someone else's problem.",
    tags: ["rust","python","learning","systems"],
    content: `<p>I wrote Python almost exclusively for ten years. Web backends, data pipelines, CLI tools, automation scripts. Python is an excellent language and I still use it constantly. But I wanted to understand what I was giving up by staying in a garbage-collected world, so I spent six months writing Rust seriously.</p>

<p>Here's what I actually found hard, and what turned out to be fine.</p>

<h2>What Was Fine: The Borrow Checker</h2>

<p>Everyone warns you about the borrow checker. It was not the hard part. The rules are consistent and the compiler errors are good. After two weeks I stopped fighting it and started using it as a design tool — if the borrow checker pushes back, it usually means my data model has a real problem.</p>

<h2>What Was Hard: Unlearning Implicit Allocation</h2>

<p>In Python, you don't think about where things live. Variables are references. Lists grow automatically. Strings are immutable objects. The runtime handles it. In Rust, every value has an owner, and you must always know where data lives — stack or heap, and who's responsible for it.</p>

<p>This is not a syntax issue. It's a mental model issue. I had ten years of intuitions built around not thinking about allocation. Rust required me to think about it constantly, and that hurt.</p>

<h2>What I Gained</h2>

<p>I understand Python better now. I know what's happening under my abstractions. I read C code without fear. And when I need something fast that doesn't need a runtime, I have a tool that's genuinely excellent.</p>

<p>The six months were worth it. Not because I write Rust daily, but because the thinking transfers.</p>`
  },
  {
    id: 9,
    title: "Terminals Are Not Retro, They're Efficient",
    date: "2024-12-30", dateStr: "December 30, 2024",
    category: "essay", readTime: "5 min read",
    excerpt: "The aesthetic appeal of terminal interfaces isn't nostalgia. It's density, composability, and the honesty of showing you exactly what's happening.",
    tags: ["terminal","productivity","tools","philosophy"],
    content: `<p>There's a condescending assumption embedded in most discussions of terminal interfaces: that people who prefer them are either nostalgic or showing off. Greybeards clinging to the past, or juniors performing seriousness.</p>

<p>I want to push back on this, because I think it misidentifies what's actually appealing about terminals — and why the appeal is rational, not sentimental.</p>

<h2>Density</h2>

<p>A terminal window can show you 200 lines of log output, a file listing, and a running process simultaneously, in a space where a GUI application would show you three buttons and a spinner. This is not a limitation of GUIs — it's a design choice. GUIs optimise for discoverability, which requires whitespace and large click targets. Terminals optimise for throughput, which requires density.</p>

<p>If you know what you're doing, density is faster.</p>

<h2>Composability</h2>

<p>Every terminal tool is a component. Pipes let you connect components without anyone planning for the connection. <code>grep</code> doesn't know about <code>awk</code>. <code>awk</code> doesn't know about <code>sort</code>. But you can chain them and get behaviour none of them were designed for.</p>

<p>GUI applications almost never compose. A button that does exactly one thing, connected to a pipeline that does exactly one thing. If you need something between those two things, you wait for a feature request.</p>

<h2>Honesty</h2>

<p>A terminal shows you what's happening. A GUI abstracts it. Sometimes abstraction is good. But when something breaks, abstraction is the enemy of diagnosis. The terminal is transparent by default. The GUI is opaque by default.</p>

<p>This is not nostalgia. It's a preference for understanding over comfort. Those are different things, and only one of them compounds.</p>`
  },
  {
    id: 10,
    title: "Git Internals You Should Actually Know",
    date: "2024-12-18", dateStr: "December 18, 2024",
    category: "tutorial", readTime: "13 min read",
    excerpt: "Git's content-addressable storage model explains every confusing command. Once you understand commits as snapshots of a tree of blobs, rebasing stops being scary.",
    tags: ["git","version-control","tutorial","internals"],
    content: `<p>Most developers use Git as a magic box: put code in, get code out, occasionally panic when something goes wrong. The panic is almost always caused by a misunderstanding about what Git is actually doing. Understanding the internals doesn't just satisfy curiosity — it makes the scary commands obvious.</p>

<h2>Three Object Types</h2>

<p>Git stores everything as objects. There are three kinds:</p>

<ul>
  <li><strong>Blob</strong> — the contents of a file. Just the bytes. No filename, no metadata.</li>
  <li><strong>Tree</strong> — a directory listing: filenames mapped to blob hashes (and other tree hashes for subdirectories).</li>
  <li><strong>Commit</strong> — a snapshot: a pointer to a tree, a pointer to the parent commit, and metadata (author, message, timestamp).</li>
</ul>

<p>Everything Git does is manipulation of these three object types. Every command is just reading or writing objects and updating references to them.</p>

<h2>Why Rebasing Stops Being Scary</h2>

<p>A commit is a snapshot, not a diff. When you rebase, Git doesn't move commits — it creates new ones with new parent pointers, applying the same changes to a different base tree. The old commits still exist until garbage collection removes them.</p>

<p>This is why <code>git reflog</code> can recover from almost anything. The objects don't disappear immediately. The reflog is just a log of where <code>HEAD</code> has pointed. Find the hash you want, check it out, you're back.</p>

<h2>The One Command to Know</h2>

<pre><code>git cat-file -p HEAD</code></pre>

<p>This shows you the commit object that HEAD points to. Run it. Look at the tree hash. Run <code>git cat-file -p &lt;tree-hash&gt;</code>. Look at the blob hashes. Run <code>git cat-file -p &lt;blob-hash&gt;</code>. You're reading raw file contents out of the object store.</p>

<p>Do that once and Git stops being magic.</p>`
  },
  {
    id: 11,
    title: "How I Structure Every Technical Blog Post",
    date: "2024-12-05", dateStr: "December 5, 2024",
    category: "notes", readTime: "3 min read",
    excerpt: "One problem, one discovery, one takeaway. The three-act structure that keeps my drafts from turning into documentation.",
    tags: ["writing","blogging","notes","process"],
    content: `<p>I've written enough posts now that I have a template I always start from. Not in the sense of boilerplate text — in the sense of a structural pattern that keeps me from getting lost in the middle of a draft.</p>

<h2>Act One: The Problem</h2>

<p>What situation were you in? What wasn't working? This is not background context. It's the reason the reader should keep reading. Make it specific and recognisable. "I had trouble with distributed systems" is not a problem. "Every time we deployed on Friday, the queue depth spiked and we'd spend Saturday in the incident channel" is a problem.</p>

<h2>Act Two: The Discovery</h2>

<p>What did you find? This is the main body of the post. But "discovery" is the right frame — not "here is comprehensive documentation of the topic," but "here is the thing I didn't know that changed how I was thinking about this." One discovery per post. If you have two, write two posts.</p>

<h2>Act Three: The Takeaway</h2>

<p>What's different now? Not a summary — a delta. What can the reader do or think differently because they read this? If you can't answer that in one sentence, the post probably isn't done yet.</p>

<p>That's the whole structure. Everything else — examples, code, links, asides — is support material for one of those three acts. If a paragraph doesn't serve an act, it doesn't belong in the post.</p>`
  },
  {
    id: 12,
    title: "Against 10x Developer Culture",
    date: "2024-11-22", dateStr: "November 22, 2024",
    category: "essay", readTime: "9 min read",
    excerpt: "The 10x developer myth celebrates individual output while ignoring the systems that constrain it. What we actually want are 10x teams — and those look very different.",
    tags: ["culture","teams","software-engineering","essay"],
    content: `<p>The 10x developer is a persistent myth in software engineering: the idea that some developers are ten times more productive than others, that identifying and hiring these people is the key to building great software, and that the rest of the field should aspire to join their ranks.</p>

<p>I think this framing is wrong, and not just because the original research doesn't support it. It's wrong because it asks the wrong question.</p>

<h2>Individual Output Is the Wrong Metric</h2>

<p>Software systems aren't built by individuals. They're built by teams working on codebases maintained over years, constrained by organisational structures, legacy decisions, unclear requirements, and the cognitive overhead of coordinating with other humans.</p>

<p>In that context, the most valuable thing a developer can do is rarely to produce more output. It's usually to reduce the coordination cost of the people around them. Write clearer code. Document the decision, not just the outcome. Give feedback that makes the next PR better. Catch the problem in review rather than production.</p>

<p>None of those things show up in an individual output metric. All of them compound across the team.</p>

<h2>What a 10x Team Looks Like</h2>

<p>I've worked in genuinely high-functioning teams. The common factor isn't a collection of exceptional individuals. It's clarity: everyone knows what they're building, why it matters, what good looks like, and how decisions get made. In that environment, average developers produce exceptional output. Remove the clarity and exceptional developers produce average output.</p>

<p>The 10x developer myth directs attention toward individual talent acquisition and away from the organisational conditions that actually determine output. It's a convenient story for people who would rather hire than improve, and a flattering one for the developers it nominates.</p>

<p>The flattery is the problem. It's hard to see what you're not measuring.</p>`
  }
];
