---
title: "Inside Smallworld Magik CIM Export: Why Incremental Change Packages Matter"
date: "2026-05-08"
excerpt: "A look at CIM Export from Smallworld Magik, and why building Incremental Change Package (ICP) logic on top of it made client data delivery faster, smaller, and far more reliable."
tags: ["Smallworld Magik", "GIS", "CIM", "ICP"]
---

If you work with utility GIS systems for long enough, you'll run into **CIM** — the Common Information Model. It's an open standard for representing power system network data so that different software systems (GIS, network management, planning tools) can exchange information without everyone needing a custom integration for everyone else.

A big part of my work involves **Smallworld Magik's CIM Export** functionality — extracting utility network data from Smallworld and packaging it in a CIM-compliant format for clients. This post is about one specific piece of that puzzle: **Incremental Change Packages (ICP)**.

## The starting point: full exports

The simplest way to give a client an up-to-date view of their network data is a **full export** — extract everything, package it, send it over. It's simple to reason about and, for small networks, perfectly fine.

The problem is that utility networks are *big*. A full export of an entire distribution network can mean:

- Long export times, often run overnight
- Large file transfers
- The receiving system having to reprocess the *entire* dataset just to pick up a handful of changes
- More room for transient errors over a long-running job

For clients who need frequent updates — daily or even more often — full exports quickly become the bottleneck.

## Enter Incremental Change Packages (ICP)

The idea behind ICP is simple to state and satisfying to implement well: **only export what changed.**

Instead of re-exporting the whole network every time, an ICP captures:

- **Created** features since the last export
- **Updated** features (with enough information to know what changed)
- **Deleted** / retired features

Each ICP is tied to a specific baseline — typically the previous full export or the last successfully applied ICP — so the receiving system can apply changes in order and stay in sync without ever needing the full dataset again (until a full re-sync is explicitly requested).

## How we approached it

At a high level, the ICP logic we implemented in the CIM Export workflow does the following:

```text
1. Identify the last successful export point (timestamp / version marker)
2. Query Smallworld for objects changed since that point
     - new objects  → CREATE entries
     - modified objects → UPDATE entries (changed attributes + geometry if applicable)
     - removed/retired objects → DELETE entries
3. Map each changed object to its CIM representation
4. Package the change set into a CIM-compliant ICP file
5. Record the new export point as the baseline for the next run
```

A few implementation details that mattered a lot in practice:

### Change detection has to be trustworthy

The whole approach falls apart if "changed since X" isn't accurate. We relied on Smallworld's own change-tracking/versioning data rather than trying to diff full snapshots ourselves — diffing large geometry-heavy datasets is slow and error-prone, while letting the source system tell you what changed is both faster and more correct.

### Client-specific configuration

Different clients care about different parts of the network and want different levels of detail in their CIM output. Rather than maintaining separate export scripts per client, the ICP logic reads from a **per-client configuration** that controls things like:

- Which object types/classes are included
- Which attributes get mapped into the CIM output
- Whether geometry is included for unchanged-but-referenced objects (sometimes needed for context even if the object itself didn't change)

This configuration-driven approach meant onboarding a new client mostly became a configuration exercise rather than a code change — a much safer and faster process.

### Idempotency and ordering

Because ICPs are applied in sequence, two things had to be guaranteed:

- **Ordering** — an ICP must never be generated or applied out of order relative to its baseline.
- **Idempotency** — if a client fails to apply an ICP and needs it resent, resending the *same* ICP should produce the same result, not a duplicate or conflicting one.

We handled this by tying every ICP to an explicit baseline/version identifier, and rejecting (rather than silently accepting) any apply request where the baseline didn't match the client's current state.

## The payoff

Once ICP was in place for a client:

- Day-to-day exports went from large, multi-hour full extracts to small, fast delta packages.
- Clients could apply updates far more frequently, keeping their downstream systems closer to real-time.
- Full exports became a rare "re-sync" operation rather than the everyday norm — used mainly for onboarding or recovery.

It's a great example of how a relatively small piece of logic — *only send what changed* — can have an outsized impact on a data pipeline, as long as the underlying change-tracking and configuration are solid. It's also exactly the kind of detail-oriented, "make the pipeline boring and reliable" work that I've come to enjoy most in GIS engineering.
