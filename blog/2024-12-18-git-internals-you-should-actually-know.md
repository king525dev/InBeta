---
title: "Git Internals You Should Actually Know"
slug: git-internals-you-should-actually-know
date: 2024-12-18
authors: [king525dev]
category: tutorial
tags: ["git","version-control","tutorial","internals"]
description: "Git's content-addressable storage model explains every confusing command. Once you understand commits as snapshots of a tree of blobs, rebasing stops being scary."
---
Most developers use Git as a magic box: put code in, get code out, occasionally panic when something goes wrong. The panic is almost always caused by a misunderstanding about what Git is actually doing. Understanding the internals doesn't just satisfy curiosity — it makes the scary commands obvious.

## Three Object Types

Git stores everything as objects. There are three kinds:

-   **Blob** — the contents of a file. Just the bytes. No filename, no metadata.
-   **Tree** — a directory listing: filenames mapped to blob hashes (and other tree hashes for subdirectories).
-   **Commit** — a snapshot: a pointer to a tree, a pointer to the parent commit, and metadata (author, message, timestamp).

Everything Git does is manipulation of these three object types. Every command is just reading or writing objects and updating references to them.

## Why Rebasing Stops Being Scary

A commit is a snapshot, not a diff. When you rebase, Git doesn't move commits — it creates new ones with new parent pointers, applying the same changes to a different base tree. The old commits still exist until garbage collection removes them.

This is why `git reflog` can recover from almost anything. The objects don't disappear immediately. The reflog is just a log of where `HEAD` has pointed. Find the hash you want, check it out, you're back.

## The One Command to Know

```
git cat-file -p HEAD
```

This shows you the commit object that HEAD points to. Run it. Look at the tree hash. Run `git cat-file -p <tree-hash>`. Look at the blob hashes. Run `git cat-file -p <blob-hash>`. You're reading raw file contents out of the object store.

Do that once and Git stops being magic.
