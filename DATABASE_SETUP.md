# Database Setup Guide

NovaRead now uses a local SQLite database for development, so the API works without Docker or a locally installed PostgreSQL server.

## Local Setup

```powershell
npm install
npm run db:generate
npm run db:migrate
npm run dev
```

The SQLite file is created at:

```text
packages/database/prisma/dev.db
```

That file is ignored by git because it is local runtime data.

## Verify The API

```powershell
Invoke-RestMethod -Uri "http://localhost:4000/health"
Invoke-RestMethod -Uri "http://localhost:4000/health/db"
```

Both commands should return `ok: True`.

## Reset Local Data

Stop the API server, delete `packages/database/prisma/dev.db`, then run:

```powershell
npm run db:migrate
```

## Production Note

The current project is configured for simple local development. Before deploying with a managed PostgreSQL database, update the Prisma datasource and migration strategy for that provider.
