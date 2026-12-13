---
title: "CSS Grid Mental Models You Actually Need"
slug: css-grid-mental-models-you-actually-need
date: 2025-02-12
authors: [king525dev]
category: tutorial
tags: ["css","web","frontend","tutorial"]
description: "Most Grid tutorials throw all 18 properties at you at once. This one starts with two concepts — tracks and placement — and builds everything else from there."
---
CSS Grid has 18 properties. Most tutorials introduce all of them in the first three paragraphs, at which point your eyes glaze over and you go back to using flexbox for everything.

There's a better order. Learn two concepts first, get comfortable, then learn the rest as you need them.

## Concept 1: Tracks

A grid is made of columns and rows. CSS calls these _tracks_. You define them on the container:

```
.grid {
  display: grid;
  grid-template-columns: 200px 1fr 1fr;
  grid-template-rows: auto;
}
```

This creates three columns: one fixed at 200px, two that split the remaining space equally. The `fr` unit means "fraction of available space." That's all you need to know to build a sidebar layout.

## Concept 2: Placement

By default, Grid places items automatically — left to right, top to bottom, one per cell. This handles 80% of cases. For the other 20%, you place items explicitly:

```
.hero {
  grid-column: 1 / -1; /* span all columns */
  grid-row: 1 / 3;     /* span rows 1 and 2 */
}
```

The `-1` means "the last line." So `1 / -1` means "from the first line to the last" — a full-width span, regardless of how many columns you have.

## That's the Foundation

Tracks define the structure. Placement puts things in it. Every other Grid property — `gap`, `align-items`, `minmax()`, `auto-fill`, named areas — is a refinement on these two ideas.

Start with tracks and placement. Reach for the rest when you feel the need.
