# Deployment

## Web

Deploy `apps/web` to Vercel.

Required environment variable:

```bash
NEXT_PUBLIC_API_URL=https://api.your-domain.com/api
```

## API

Deploy `apps/api` to Render, Fly.io, Railway, AWS, or another Node host.

Required environment variables:

```bash
DATABASE_URL=postgresql://...
JWT_SECRET=...
FRONTEND_URL=https://your-domain.com
OPENAI_API_KEY=...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

## Database

Run migrations with:

```bash
npm run db:migrate
```

Use managed PostgreSQL in production. Enable automated backups, point-in-time recovery, and connection pooling.

## Storage

The development upload service returns an in-memory URL placeholder. Replace `apps/api/src/services/storage.ts` with Cloudinary or S3 upload logic before production file persistence.

## Hardening Checklist

- Enforce HTTPS and secure cookies when cookie auth is added.
- Add Redis-backed rate limiting.
- Add virus scanning for uploads.
- Add signed URLs for private document access.
- Add background workers for OCR and document extraction.
- Add audit logging for admin actions.
