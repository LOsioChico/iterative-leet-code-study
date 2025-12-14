# Iterative LeetCode Study

## Project Overview

This project is a comprehensive study on optimization techniques, following a strict iterative development methodology.
The goal is to build a LeetCode-style code submission platform, starting from a baseline implementation and progressively optimizing it to handle high-scale traffic (millions of requests).
This project is an iterative study of NestJS performance and scalability. We build a LeetCode-style code submission platform starting from a baseline and progressively optimize based on evidence gathered under load.

## Methodology: The Iterative Cycle

We employ a data-driven loop for every iteration:

1.  **Implementation**: Build or refine features based on requirements.
2.  **Load Testing**: Apply load to identify breaking points.
3.  **Analysis**: Document bottlenecks, latency percentiles, and resource usage.
4.  **Optimization**: Architect solutions for the next iteration based on concrete data.

## Iteration Structure

The project is organized by iterations, where each folder represents a snapshot of the architecture at that stage.

- **[Iteration 1: Baseline](./iteration-1)**
  - **Goal**: Establish functional requirements and baseline performance metrics.
  - **Key Features**: Postgres + TypeORM persistence for problems/submissions, asynchronous submission evaluation (mock).
  - **Status**: Active Baseline.

## Architectural Guidelines

- **Framework**: NestJS.
- **Language**: Strict TypeScript.
- **Validation**: DTOs with global validation pipes; fail fast.

## Performance Expectations & Metrics

We measure success using the following KPIs:

- **Throughput**: Requests per second (RPS).
- **Concurrency**: Maximum sustainable concurrent users.
- **Resource Efficiency**: CPU and Memory utilization patterns.

## Development Setup

### Prerequisites

- Node.js (Latest LTS)
- Yarn
- Docker (for local database and constrained environments)

### Commands

- `cd iteration-1`
- `yarn install`
- `docker compose up` — start the API and Postgres with constrained resources (CPU 1, RAM 1GiB)

## Documentation Guidelines

- Root README: general project overview, methodology, common tooling, troubleshooting.
- Iteration README: iteration-specific features, architecture, endpoints, known limitations, metrics, transition notes.
- Keep iteration docs focused and reference the root via `../README.md`.

## Common Troubleshooting

- Docker Desktop networking: access host app from container via `http://host.docker.internal:3000`.
- Port conflicts: ensure port `3000` is available or set `PORT`.
- Memory limits: constrained mode uses `NODE_OPTIONS=--max-old-space-size=1024`.
- Postgres 18+ volume path: mount at `/var/lib/postgresql` (not `/var/lib/postgresql/data`). If upgrading the image, clear old persistent data or follow `pg_upgrade` guidance from the official image docs.
