---
title: "Building an Observability Stack: Prometheus, Grafana, Loki & Tempo"
date: "2026-09-01"
tags: [devops, observability, linux]
excerpt: "Notes from setting up metrics, logs, and traces for an internal product platform from scratch."
slug: "building-an-observability-stack"
---

This is a placeholder post — replace it with your own writeup, or delete the file.

## Why observability, not just monitoring

Monitoring tells you *that* something is wrong. Observability lets you ask *why*,
without having shipped a dashboard for that specific failure mode ahead of time.
At Appneural, I set up three pillars for an internal product platform:

- **Metrics** — Prometheus scraping service and node exporters, visualized in Grafana.
- **Logs** — Loki, shipped from containers via a lightweight agent, queried with LogQL.
- **Traces** — Tempo, instrumented through OpenTelemetry, to follow a request across
  services.

## What actually mattered in practice

1. Alertmanager routing rules that don't page anyone at 2 AM for noise.
2. Dashboards built around a handful of golden signals (latency, traffic, errors,
   saturation) rather than one per metric that exists.
3. Correlating a trace ID in a log line back to a Tempo trace — this is the thing
   that actually saves debugging time.

## A minimal docker-compose stack

```yaml
services:
  prometheus:
    image: prom/prometheus
    ports:
      - "9090:9090"
  grafana:
    image: grafana/grafana
    ports:
      - "3000:3000"
  loki:
    image: grafana/loki
    ports:
      - "3100:3100"
```

Swap in your own scrape configs and retention settings — this is just the shape
of it, not a production-ready setup.

---

*Replace this post with your own notes on Linux, DevOps, or whatever you're
building — this file lives at `src/content/blog/building-an-observability-stack.md`.*
