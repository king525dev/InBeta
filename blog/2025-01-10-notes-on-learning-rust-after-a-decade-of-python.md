---
title: "Notes on Learning Rust After a Decade of Python"
slug: notes-on-learning-rust-after-a-decade-of-python
date: 2025-01-10
authors: [king525dev]
category: notes
tags: ["rust","python","learning","systems"]
description: "The borrow checker is not the hard part. The hard part is unlearning the assumption that the garbage collector is someone else's problem."
---
I wrote Python almost exclusively for ten years. Web backends, data pipelines, CLI tools, automation scripts. Python is an excellent language and I still use it constantly. But I wanted to understand what I was giving up by staying in a garbage-collected world, so I spent six months writing Rust seriously.

Here's what I actually found hard, and what turned out to be fine.

## What Was Fine: The Borrow Checker

Everyone warns you about the borrow checker. It was not the hard part. The rules are consistent and the compiler errors are good. After two weeks I stopped fighting it and started using it as a design tool — if the borrow checker pushes back, it usually means my data model has a real problem.

## What Was Hard: Unlearning Implicit Allocation

In Python, you don't think about where things live. Variables are references. Lists grow automatically. Strings are immutable objects. The runtime handles it. In Rust, every value has an owner, and you must always know where data lives — stack or heap, and who's responsible for it.

This is not a syntax issue. It's a mental model issue. I had ten years of intuitions built around not thinking about allocation. Rust required me to think about it constantly, and that hurt.

## What I Gained

I understand Python better now. I know what's happening under my abstractions. I read C code without fear. And when I need something fast that doesn't need a runtime, I have a tool that's genuinely excellent.

The six months were worth it. Not because I write Rust daily, but because the thinking transfers.
