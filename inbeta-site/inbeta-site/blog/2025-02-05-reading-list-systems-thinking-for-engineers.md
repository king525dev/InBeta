---
title: "Reading List: Systems Thinking for Engineers"
slug: reading-list-systems-thinking-for-engineers
date: 2025-02-05
authors: [king525dev]
category: notes
tags: ["books","systems","engineering","notes"]
description: "Six books that changed how I debug distributed systems and design APIs. Annotated with the specific idea I keep returning to from each."
---
These aren't ranked. They're the books I think about when debugging something that shouldn't be broken, or designing something that needs to not break.

## Thinking in Systems — Donella Meadows

The idea I return to: _stocks and flows_. Most system failures are mismatches between how fast a stock depletes and how fast it refills. Applies to queues, caches, budgets, and team energy equally.

## The Art of Doing Science and Engineering — Richard Hamming

The idea I return to: _you should be working on important problems_. Hamming's question — "what are the most important problems in your field, and why aren't you working on them?" — is uncomfortable in the best way.

## Designing Data-Intensive Applications — Martin Kleppmann

The idea I return to: _the difference between durability and availability is a spectrum, not a binary_. Every distributed system makes a tradeoff. Knowing which tradeoff yours makes prevents a lot of surprises.

## A Philosophy of Software Design — John Ousterhout

The idea I return to: _deep modules_. A good module has a simple interface and complex implementation. A bad module has a complex interface and simple implementation. Most codebases have too many of the latter.

## The Systems Bible — John Gall

The idea I return to: _a complex system that works evolved from a simple system that worked_. This is why rewrites fail and why the right move is usually to add a small working thing to the existing working thing.

## An Introduction to General Systems Thinking — Gerald Weinberg

The idea I return to: _the principle of indifference_. Laws of nature are the same everywhere. Your software systems aren't special. The failure modes have been seen before.
