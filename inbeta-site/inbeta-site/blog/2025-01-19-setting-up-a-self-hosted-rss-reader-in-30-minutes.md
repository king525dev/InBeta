---
title: "Setting Up a Self-Hosted RSS Reader in 30 Minutes"
slug: setting-up-a-self-hosted-rss-reader-in-30-minutes
date: 2025-01-19
authors: [king525dev]
category: tutorial
tags: ["rss","self-hosting","linux","tutorial"]
description: "Miniflux on a $4 VPS, behind Caddy with automatic HTTPS. The complete walkthrough including the two config options the docs bury on page three."
---
RSS is not dead. It's just been replaced, for most people, by algorithmic feeds that serve engagement over information. Taking your reading back into your own hands takes about 30 minutes and costs $4/month.

## What You Need

-   A VPS — I use Hetzner's CX11 (2GB RAM, $4/mo). Any Ubuntu 22.04 box works.
-   A domain name pointed at the server's IP.
-   15 minutes.

## Install Caddy

```
apt install -y debian-keyring debian-archive-keyring apt-transport-https
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
apt update && apt install caddy
```

Caddy handles HTTPS automatically. No certbot, no renewal cron jobs. Edit `/etc/caddy/Caddyfile`:

```
reader.yourdomain.com {
  reverse_proxy localhost:8080
}
```

## Install Miniflux

```
curl -o /usr/local/bin/miniflux https://github.com/miniflux/v2/releases/latest/download/miniflux-linux-amd64
chmod +x /usr/local/bin/miniflux
```

The two config options the docs bury: set `CLEANUP_FREQUENCY_HOURS=24` to avoid hammering feeds, and set `POLLING_FREQUENCY=60` (minutes) rather than the default 15. Your VPS will thank you.

## Run It

Create a systemd service, enable it, start Caddy. You now have a private, fast, ad-free RSS reader that you own. Add feeds from sites you actually want to read. Unsubscribe from the algorithm.
