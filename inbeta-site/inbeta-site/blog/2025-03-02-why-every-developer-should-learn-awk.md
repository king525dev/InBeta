---
title: "Why Every Developer Should Learn AWK"
slug: why-every-developer-should-learn-awk
date: 2025-03-02
authors: [king525dev]
category: tutorial
tags: ["awk","shell","unix","tutorial"]
description: "AWK is a 50-year-old text-processing language that still ships on every Unix system. Learn its three-part rule model and stop reaching for Python just to count CSV columns."
---
AWK is not retro. AWK is efficient. It's been shipping on every Unix and Linux system since 1977, which means if you can write it, it runs everywhere — no interpreter to install, no virtualenv to activate, no `pip install` to run.

More importantly: it's the right tool for a specific and common class of problem. That class is: _do something to every line of text that matches a pattern_.

## The Three-Part Rule

Every AWK program is a sequence of rules. Each rule has the shape:

```
pattern { action }
```

AWK reads your input line by line. For each line, it checks every rule. If the pattern matches, it runs the action. If there's no pattern, the action always runs. If there's no action, it prints the line.

That's the whole mental model. Everything else is detail.

## Three Examples That Cover 80% of Use Cases

**Print the third column of a CSV:**

```
awk -F',' '{ print $3 }' data.csv
```

**Sum a column of numbers:**

```
awk '{ sum += $1 } END { print sum }' numbers.txt
```

**Filter lines where column 2 is greater than 100:**

```
awk '$2 > 100' data.txt
```

## The Part Most Tutorials Skip

AWK has `BEGIN` and `END` blocks. `BEGIN` runs before any input is read — useful for printing headers or initialising variables. `END` runs after all input — useful for printing totals or summaries.

Combine them and you have a complete data pipeline in one line that runs anywhere.

Learn the three-part rule. The rest follows naturally.
