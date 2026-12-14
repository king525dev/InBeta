---
title: "Building a Zettelkasten with Plain Text Files"
slug: building-a-zettelkasten-with-plain-text-files
date: 2025-03-14
authors: [king525dev]
category: notes
tags: ["productivity","tools","notes","plaintext"]
description: "After years of wrestling with fancy note-taking apps, I moved everything into Markdown files managed by a single shell script. Here's the system that finally stuck."
---
I've tried everything. Notion, Obsidian, Roam, Bear, Apple Notes, a custom SQLite database. Each one taught me something, and each one eventually got in the way.

The problem is never the tool itself — it's the gap between the tool's mental model and your own. Every app has opinions about structure, hierarchy, and linking. When those opinions clash with how you actually think, you spend more energy managing the system than using it.

## The Setup

Everything lives in `~/notes/`. Each note is a `.md` file named with a timestamp prefix: `20250112-borrow-checker.md`. No folders. No hierarchy. Just a flat pile of timestamped files.

A single shell script — 40 lines — handles everything:

-   **n new** — opens a new note in `$EDITOR` with a timestamp filename and blank template
-   **n search "query"** — greps across all notes, shows filenames + matching lines
-   **n today** — lists everything created or modified today
-   **n tag productivity** — finds notes containing `#productivity`

## Why It Stuck

Plain text survives everything. No app updates, no format migrations, no vendor lock-in. A note I write today will be readable in 30 years. Git handles versioning. `grep` handles search. `fzf` handles fuzzy finding. The tools I already know become the interface.

The other thing: friction is a feature. When opening a new note requires three menu clicks and a template selection dialogue, you open fewer notes. When it's `n new` and you're in your editor in under a second, you capture more.

## What I Gave Up

Pretty graphs of linked notes. Mobile sync (I use Working Copy + iSH for this). Fancy block editors. If those matter to you, this system isn't for you. But if you mostly write at a desk and think in prose, the tradeoff is worth it.

The script is on GitHub if you want the starting point. Steal it, modify it, ignore it. The point isn't the script — it's owning the system.
