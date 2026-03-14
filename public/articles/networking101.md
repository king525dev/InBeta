# Networking 101

Ever since I introduced my homelab to the world, I’ve been living in networking purgatory.

I thought I understood “basic networking.” I did not.

What I understood was: plug in cable → internet works → don’t ask questions.

The moment I started actually building things — Proxmox nodes, internal services, reverse proxies, VPN tunnels — I suddenly found myself drowning in acronyms. NAT. DHCP. DNS. TCP. WAN. LAN. TLS. Layer 7. It felt like networking had its own private language, and I wasn’t invited to the meeting.

So this article is me forcing myself to understand it properly.

From the very beginning.

## What Is a Network, Really?

Strip away the buzzwords, and it’s simple.

A network is just a group of devices that can send each other messages.

That’s it.

Your laptop.  
Your phone.  
Your router.  
A server.  
Your smart TV that somehow needs a firmware update every week.

They’re all just devices passing digital notes to each other.

Those notes are called packets.

A computer network is simply devices connected together that exchange data using agreed rules — called protocols.

That’s the foundation.

Everything else is layers on top of that.

## Identity: IP Addresses

If devices are sending notes, they need names.

That’s where IP addresses come in.

An IP address is like a house address. If I want to send you a letter, I need to know where you live.

Same thing here.

On a local network, your devices might look like this:

```
192.168.8.10
192.168.8.15
192.168.8.23
```

Each one is unique within that network.

There are two main formats:

- IPv4 → `192.168.1.5`

- IPv6 → long alien-looking strings like `2001:0db8:85a3::8a2e`

Without IP addresses, nothing knows where to send anything.

Your Jellyfin server wouldn’t stream.  
Your Proxmox UI wouldn’t load.  
Your file shares wouldn’t exist.

It would just be digital shouting into the void.

## Ports: The Room Inside the House

An IP address identifies the building.

A port identifies the room.

When you connect to:

```
192.168.1.10:80
```

You’re saying:

- Device → 192.168.1.10

- Service → Port 80

Port 80 usually means HTTP.  
Port 443 means HTTPS.  
Port 22 means SSH.  
Port 8006 happens to be Proxmox’s web interface.

One device can run many services.  
Ports keep them separated.

Without ports, everything would collide.

## DNS: Because Humans Hate Numbers

Now here’s the part that made me appreciate how thoughtful networking actually is.

Nobody wants to remember:

```
142.250.190.14
```

We want to remember:

```
google.com
```

DNS (Domain Name System) translates human-readable names into IP addresses.

It’s basically the internet’s contact list.

In a homelab, this matters more than you’d think. Typing `jellyfin.local` feels civilized. Typing raw IP addresses feels like I’m configuring a missile silo.

DNS makes the system usable.

## LAN vs WAN

Once I understood IPs and DNS, the next confusion was this:

What’s the difference between LAN and WAN?

A LAN (Local Area Network) is your private bubble.

Your dorm room.  
Your apartment.  
Your home.

Inside my LAN:

- Samba shares files.

- Jellyfin streams movies.

- Proxmox manages VMs.

- Pi-hole blocks ads.

It’s my digital kingdom.

The WAN (Wide Area Network) is everything outside that bubble.

The internet.

When I plug my GL.iNet router into dorm Wi-Fi, that Wi-Fi is my WAN connection. My router then creates my private LAN behind it.

Two different worlds.

Connected by one device.

## The Router: The Gatekeeper

A router connects two networks.

That’s its entire job.

In my case:

```
Dorm WiFi (Internet)
        ↓
GL.iNet Router
        ↓
My Private LAN
```

The router decides:

- What goes out.

- What comes in.

- Where packets should be sent.

And it performs something called NAT.

## NAT: The Apartment Illusion

NAT stands for Network Address Translation.

Imagine an apartment building with 20 rooms but only one street address.

From outside, everyone sees:

```
123 Dorm Street
```

Inside, there are 20 separate apartments.

That’s NAT.

All devices inside your LAN share one public IP address. The router rewrites outgoing packets and keeps track of who started which conversation so replies can be sent back correctly.

Without NAT, we would’ve run out of IPv4 addresses decades ago.

It’s one of those invisible pieces holding the modern internet together.

## DHCP: The Automatic Room Assignment

When a device joins your network, how does it get an IP address?

You don’t manually assign one every time (unless you enjoy pain).

That’s DHCP.

Dynamic Host Configuration Protocol automatically assigns:

- An IP address

- A gateway (your router)

- A DNS server

Your router usually handles this.

Plug in a new device, and it just works.

Which is honestly kind of magical.

## Firewalls: The Security Guard

A firewall is exactly what it sounds like.

It filters traffic based on rules.

Allow this.  
Block that.  
Reject everything else.

Most routers include firewall functionality.

Without it, every service you run would be exposed directly to the internet.

And the internet is not friendly.

## VPNs: Building a Private Tunnel

Now things get interesting.

A VPN creates an encrypted tunnel over the public internet.

Imagine building a private hallway through a busy city. Only you and your friend have the key.

That’s a VPN.

Two common names show up here:

### OpenVPN

Older.  
Stable.  
Widely used.  
A bit heavier.

Think armored truck.

### WireGuard

Modern.  
Fast.  
Tiny codebase.  
Very clean cryptography.

Think sports car.

WireGuard is what powers tools like Tailscale.

## Tailscale: The Magic Door

Tailscale sits on top of WireGuard and handles the complicated parts.

Normally, connecting devices across the internet requires:

- Port forwarding

- Firewall configuration

- NAT traversal headaches

Tailscale just… does it.

It builds a secure mesh network between your devices. They get virtual IPs (usually 100.x.x.x), and suddenly your laptop and server behave like they’re on the same LAN — even if one is in a lecture hall and the other is in your dorm.

For someone who can’t control the university firewall, this is borderline unfair.

In a good way.

## Reverse Proxies: Cleaning Up the Mess

At some point, your homelab grows.

And it becomes chaos.

```
192.168.1.10:8080
192.168.1.10:8096
192.168.1.10:3000
192.168.1.10:8000
```

It works.

But it’s ugly.

You don’t want to remember ports.  
You want:

```
notes.mydomain.com
media.mydomain.com
dashboard.mydomain.com
```

This is where reverse proxies come in.

A reverse proxy sits in front of your services.

Client → Reverse Proxy → Internal Services

It receives incoming requests and decides which internal service should handle them.

## Nginx vs Traefik

Nginx is the classic solution.

Extremely stable.  
Very powerful.  
Manual configuration.  
Massive community.

It can:

- Serve websites

- Act as reverse proxy

- Handle HTTPS

- Load balance

- Cache content

It becomes your “front door.”

Traefik is more modern.

It’s designed for dynamic environments — especially containers.

If you spin up a new Docker container, Traefik can detect it automatically and route traffic without manual config edits.

Nginx is a powerful receptionist.

Traefik is an automated air traffic controller constantly scanning for new arrivals.

Both operate at Layer 7 — the application layer — meaning they understand HTTP, domains, and URLs.

Routers don’t.  
Switches don’t.

Reverse proxies do.

## TCP vs UDP

Underneath all of this, data needs to move reliably.

TCP guarantees:

- Ordered delivery

- Error checking

- Retransmission

- A three-way handshake to start communication

It’s slower but safe.

Used for web browsing, email, file transfers.

UDP is different.

No handshake.  
No guarantees.  
Just send it.

It’s faster.  
Lower overhead.

Used for streaming, gaming, DNS queries.

If a packet drops in a video stream, you won’t notice.  
If a packet drops during a bank transfer, you absolutely will.

That’s why both exist.

## The Big Mental Model

Now let’s trace what actually happens when you visit:

```
https://example.com
```

1. DNS translates the name to an IP.

2. Your device creates a TCP connection.

3. Your router performs NAT.

4. The ISP routes the packet across the internet.

5. The remote server responds.

6. If using HTTPS, TLS encryption is negotiated.

7. If a reverse proxy exists, it forwards the request to the correct internal service.

8. The service responds.

9. The response travels all the way back.

All of this happens in milliseconds.

And it involves:

- MAC addresses at Layer 2

- IP addresses at Layer 3

- TCP/UDP at Layer 4

- HTTP at Layer 7

- NAT rewriting addresses

- Firewalls filtering traffic

- Reverse proxies routing requests

- VPN tunnels encrypting everything

When I first started my homelab, I saw these as separate tools.

Now I see them as layers of a single system.

Networking isn’t random jargon.

It’s a stack of responsibilities.

Each layer solves a specific problem:

- Identity (IP)

- Service separation (Ports)

- Name translation (DNS)

- Automatic configuration (DHCP)

- Network boundaries (Routers)

- Address conservation (NAT)

- Security (Firewalls)

- Privacy (VPN)

- Traffic management (Reverse Proxies)

- Reliable transport (TCP)

Once you see the layers, it stops feeling chaotic.

It starts feeling engineered.

And honestly, that’s what made everything click for me.

Networking isn’t magic.

It’s structured.

Complicated, yes.

But structured.

And once you understand how a single packet travels from your laptop, through your router, across the internet, into a reverse proxy, and finally into a container running on your Proxmox node…

You stop being intimidated.

You start being curious.

Which, in my experience, is usually the point where things finally begin to make sense.
