# Iteration 1: LeetCode App - Baseline Implementation

[← Return to Project Root](../README.md)

## Overview

This iteration implements the core functional requirements of the LeetCode clone.
It uses Postgres persistence via TypeORM, with the same simple async evaluation flow to establish a baseline that better reflects a real project.

## Functional Requirements

### Core Features

1. **Problem Management**
   - List all problems (GET /problems)
   - Get problem by ID (GET /problems/:id)
   - Persistent storage with Postgres + TypeORM
   - Problems are seeded on application startup when empty (4 sample problems)
   - No API endpoint for creating problems in this iteration

2. **Code Submission**
   - Submit code for a problem (POST /submissions)
   - Basic validation (check if problem exists)
   - Asynchronous evaluation
   - Submissions created immediately with 'pending' status
   - Evaluation happens in background and updates status when complete
   - Return submission immediately (status: 'pending')
   - All database operations go through TypeORM repositories
   - List all submissions (GET /submissions)
   - Get submission by ID (GET /submissions/:id)

### Data Models

**Problem:**

- id: number
- title: string
- description: string
- difficulty: 'easy' | 'medium' | 'hard'
- starterCode: string

**Submission:**

- id: number (auto-generated)
- problemId: number
- code: string
- status: 'pending' | 'accepted' | 'rejected' | 'error'
- result: string (feedback message)
- submittedAt: Date

## Architecture

### Design Principles (Iteration 1)

- **Simplicity First**: Using the simplest possible NestJS patterns
- **Real Database**: Postgres via TypeORM with simple configuration
- **Modular Structure**: Separate modules for problems and submissions
- **Input Validation**: Using class-validator and class-transformer for request validation
- **Minimal Dependencies**: NestJS core packages plus validation libraries
- **Read-Only Problems**: Problems are pre-seeded, no creation endpoint to keep iteration-1 simple

### Architecture Components

- **Controllers**: Handle HTTP requests/responses
- **Services**: Business logic (problem management, submission processing)
- **Repositories**: TypeORM repositories for data access
- **Database**: Postgres (Docker) with minimal config and `synchronize: true` for simplicity
- **No Authentication**: Skip auth for now
- **Async Submission Processing**: Fire-and-forget evaluation, status updates persisted

### Project Structure

```
src/
  main.ts
  app.module.ts
  problems/
    problems.controller.ts
    problems.service.ts
    problems.module.ts
    entities/
      problem.entity.ts
  submissions/
    submissions.controller.ts
    submissions.service.ts
    submissions.module.ts
    dto/
      create-submission.dto.ts
    entities/
      submission.entity.ts
```

## API Endpoints

- `GET /problems` - List all problems
- `GET /problems/:id` - Get problem by ID
- `POST /submissions` - Submit code for evaluation
  - Body: `{ problemId: number, code: string }`
- `GET /submissions` - List all submissions
- `GET /submissions/:id` - Get submission by ID

**Note**: Problems are seeded on application startup and cannot be created via API in this iteration.

### Validation

POST endpoints validate request bodies using class-validator:

- **CreateSubmissionDto**: `problemId` (required, number), `code` (required, string)
- Invalid requests return 400 Bad Request with detailed error messages
- Validation is enabled globally via ValidationPipe with whitelist and transform options

## Setup

```bash
# Install dependencies
$ yarn install

# Start Postgres + App via Docker Compose (recommended)
$ docker compose up

# Or run locally (ensure Postgres is reachable via DB_* envs)
$ yarn run start:dev
```

## Current Known Problems & Limitations

**Following the project philosophy of documenting bottlenecks before iterating**, we acknowledge the following known limitations and design decisions:

### Architecture Limitations

1. **Minimal DB Configuration**
   - Uses `synchronize: true` for simplicity
   - No migrations in this iteration
   - No explicit indexing strategy

2. **No Authentication/Authorization**
   - All endpoints are publicly accessible
   - No user management
   - No rate limiting per user
   - No access control

3. **Mock Code Evaluation**
   - Code is not actually executed
   - Random acceptance/rejection (70% acceptance rate)
   - No real test case validation
   - No code security checks

4. **Asynchronous Submission Processing**
   - Submissions are created with 'pending' status
   - Evaluation happens asynchronously in background
   - No actual queue system (fire-and-forget async calls)
   - No queue persistence or retry mechanisms
   - No worker pool or concurrency limits

5. **No Caching**
   - Every request hits the "database"
   - No response caching
   - No problem list caching
   - Repeated queries have same latency

6. **No Error Recovery**
   - No retry mechanisms
   - No circuit breakers
   - No graceful degradation
   - Single point of failure

7. **Limited Scalability**
   - Single instance only
   - No horizontal scaling support
   - No load balancing
   - Memory grows unbounded with submissions

8. **Read-Only Problem Management**

- Problems cannot be created via API
- Problems are only seeded on startup
- No problem update or deletion endpoints
- Limited to pre-defined problem set

### Performance Expectations

Based on the current architecture, we expect:

- **Database Layer**: Near-zero latency (in-memory)
- **Submission Creation**: Immediate response
- **Code Evaluation**: Near-zero latency (mock evaluation)
- **Memory Usage**: Will grow linearly with number of problems and submissions
- **Concurrent Requests**: Limited by Node.js event loop and memory
- **Asynchronous Processing**: Evaluation doesn't block request response

### What We Will Measure

During stress testing, we will document:

- Maximum concurrent users before degradation
- Throughput (requests per second)
- Memory usage patterns
- CPU usage patterns
- Error rates and types
- Where and how the system breaks

## Testing

This iteration establishes the baseline. Following the project's testing approach:

### Load Testing Plan

- Set up Docker with resource limits (simulating small instance types)
- Document baseline performance metrics:
  - Throughput (requests per second)
  - Error rates and types
  - Resource usage (CPU, memory)
  - Concurrent user capacity before breaking
- Test until the system breaks and document where/how it breaks

## Transition to Next Iteration

The findings from this iteration's stress testing will determine the focus of Iteration 2. We will analyze the bottlenecks (CPU, memory, or event loop) and propose architectural changes to address them.

**Key Deliverables for Transition:**

1. Load Test Report.
2. Bottleneck Analysis.
3. Proposal for Iteration 2.

## Postgres Persistence (Updated)

- Storage now uses Postgres via TypeORM repositories.
- Configuration is managed by `@nestjs/config` with `DB_*` env vars.
- Tables are auto-created in dev (`synchronize: true`), and problems seed only when empty.

## Flows

```mermaid
flowchart TD
  A[Client] --> B[NestJS Controller]
  B --> C[ProblemsService]
  C --> D[TypeORM Repository<Problem>]
  D --> E[(Postgres)]
```

```mermaid
sequenceDiagram
  participant C as Client
  participant API as Controller
  participant S as SubmissionsService
  participant RP as Repo<Problem>
  participant RS as Repo<Submission>
  participant DB as Postgres
  C->>API: POST /submissions
  API->>S: create(dto)
  S->>RP: findOne(problemId)
  RP->>DB: SELECT
  S->>RS: save(pending)
  RS->>DB: INSERT
  S-->>C: Return (pending)
  S->>S: async evaluate
  S->>RS: update(status/result)
  RS->>DB: UPDATE
```
