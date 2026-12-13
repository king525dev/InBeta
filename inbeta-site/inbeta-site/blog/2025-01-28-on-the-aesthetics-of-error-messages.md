---
title: "On the Aesthetics of Error Messages"
slug: on-the-aesthetics-of-error-messages
date: 2025-01-28
authors: [king525dev]
category: essay
tags: ["ux","developer-experience","writing"]
description: "Good error messages are a form of care. They assume a confused human, not a broken machine. A tour through the best and worst of error UX in developer tooling."
---
I've been thinking about error messages lately. Specifically about the difference between an error message that makes you feel like the problem is your fault and one that makes you feel like the problem is solvable.

The gap between those two is entirely in the writing.

## What Bad Error Messages Have in Common

They describe what happened to the machine, not what the human needs to do. They use internal identifiers the user has no way to know. They provide a code and assume you'll Google it. They blame: "Invalid input," "Permission denied," "Unknown error."

The worst ones are technically accurate and completely useless. "NullPointerException at line 847" is true. It is also, for the person staring at it at 11pm, worthless.

## What Good Error Messages Have in Common

Elm's compiler is the canonical example. It says things like: "I noticed you wrote `lenght` — did you mean `length`? I have seen this happen a lot." It assumes good intent. It offers a next step. It doesn't make you feel stupid.

Rust's borrow checker errors took years to get right, but they're now remarkable: they show you the conflicting borrows with arrows, explain the rule being violated, and often suggest the fix in the same message.

## The Principle

Good error messages are written by someone who has imagined a specific confused person reading them. Bad error messages are written by someone who has imagined no one.

The next time you write an error message, try to write it for the most stressed, least context-having version of the person who will see it. That's usually a future version of yourself at 11pm. Be kind to them.
