---
title: "Building a Public-Facing GIS Web App with React, MapLibre GL & PostGIS"
date: "2026-02-18"
excerpt: "How we took an internal utility-network GIS tool and turned it into a publicly hostable web application with a live sketching tool, using React, MapLibre GL, FastAPI, and PostGIS."
tags: ["GIS", "React", "MapLibre GL", "PostGIS", "FastAPI"]
---

One of the first big projects I worked on as a Junior Developer at RedPlanet Spatial Solutions was turning an internal utility-network viewer into a web application that could be hosted publicly and used by field teams, planners, and external stakeholders — not just GIS specialists sitting in front of desktop Smallworld clients.

This post walks through the high-level architecture, the decisions behind it, and a few lessons learned along the way.

## The problem with "desktop-only" GIS

Utility companies (think electricity, gas, and water networks) often store their network data in specialist GIS platforms like **Smallworld Magik**. That's great for engineers doing detailed network design, but it's overkill — and inaccessible — for:

- Field crews who just need to see asset locations and statuses on a map
- Project managers who want a quick visual of network changes
- External partners who need a read-only view without a full GIS license

The goal was to expose a curated slice of that network data through a lightweight, fast, browser-based map that anyone with a link (and the right role) could open.

## Why React + MapLibre GL

We landed on **React** for the frontend and **MapLibre GL JS** for the map rendering layer.

MapLibre GL was the right call for a few reasons:

- It's a fully open-source fork of Mapbox GL JS — no vendor lock-in or per-load pricing for an internal/enterprise tool.
- It renders **vector tiles**, which meant we could push fairly dense utility network layers (poles, lines, transformers, valves, pipes) without the browser choking on thousands of GeoJSON features.
- The styling API is expressive enough to mirror the symbology utility engineers already expect from their Smallworld views — different line styles for voltage levels, icon sets for equipment types, and zoom-dependent label density.

On the backend, we used **FastAPI** in front of **PostgreSQL/PostGIS**. FastAPI's async support made it straightforward to serve tile requests and feature queries concurrently, and PostGIS gave us proper spatial indexing (`GIST` indexes on geometry columns) so that bounding-box queries for the current map viewport stayed fast even as the dataset grew.

A simplified version of the data flow looks like this:

```text
Smallworld Magik (source of truth)
        │  CIM export / sync job
        ▼
PostgreSQL + PostGIS  ──►  FastAPI (tile + feature endpoints)
        │
        ▼
React + MapLibre GL (browser)
```

## The geospatial sketching tool

The feature that got the most attention from field teams was the **sketching tool** — the ability to draw directly on the map.

Field engineers needed a way to:

1. Draw a point, line, or polygon to flag a new asset, a fault location, or a proposed change.
2. Attach a short note or category to that sketch.
3. Have that sketch persist and sync back so the office team could review it later.

Under the hood, each sketch is stored as a **GeoJSON feature** with a small metadata payload (author, timestamp, category, note) in its own PostGIS table, separate from the authoritative network data. That separation mattered a lot — it meant field annotations could never accidentally corrupt the source network dataset, and we could moderate/clean up sketches independently.

On the frontend, MapLibre's `GeoJSONSource` combined with a custom drawing layer gave us:

- Click-to-place points
- Click-and-drag for lines and polygons
- Live preview of the geometry being drawn before it's committed
- A simple property form (category dropdown + free-text note) that appears once a shape is finished

## Role-based access, kept simple

Because this was going to be **publicly reachable**, access control was non-negotiable. Rather than building a heavyweight permissions system up front, we kept it pragmatic:

- Authentication issues a signed token with a `role` claim (e.g. `viewer`, `field`, `admin`).
- The FastAPI layer checks that role on every request — `viewer` roles get read-only map data, `field` roles can also create/edit sketches, and `admin` roles get access to configuration and moderation endpoints.
- The frontend hides UI affordances (like the sketch toolbar) based on the same role, but the **real enforcement always happens server-side** — the UI hiding is just a UX nicety, never the security boundary.

## Lessons learned

A few things I'd pass on to anyone building something similar:

- **Coordinate systems will bite you.** Smallworld data often lives in a local projected CRS, while web maps expect `EPSG:4326` / `EPSG:3857`. Get your transformation pipeline right and tested early — debugging "why is my point in the ocean" issues late in a project is no fun.
- **Tile generation strategy matters.** For data that changes daily, on-the-fly vector tile generation from PostGIS (e.g. via `ST_AsMVT`) is simpler to keep in sync than pre-baked tile sets, even if it costs a little more per request.
- **Keep user-generated content separate from source-of-truth data.** The sketching layer being its own table made moderation, rollback, and syncing dramatically simpler.

Overall, this project was a great introduction to the kind of work that sits at the intersection of classic GIS and modern web development — and it's the foundation a lot of the automation and AI-assisted features I've worked on since have been built on top of.
