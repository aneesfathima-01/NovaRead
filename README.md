# NovaRead

NovaRead is a production-ready starter for an accessibility-first reading workspace: dyslexia-friendly customization, universal document storage, AI reading support, text-to-speech, annotations, analytics, and an admin dashboard.

## Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS, Zustand, Three.js
- Backend: Node.js, Express, TypeScript
- Database: Prisma with local SQLite for development
- Auth: JWT-ready local auth and OAuth extension points
- Storage: Cloudinary/S3-ready upload abstraction
- AI: OpenAI API integration surface

## Quick Start

```bash
npm install
cp .env.example .env
npm run db:generate
npm run db:migrate
npm run dev
```

Frontend runs on `http://localhost:3000`; API runs on `http://localhost:4000`.

## Production Notes

1. Keep local development on SQLite, or add a production database provider before deployment.
2. Set a strong `JWT_SECRET`.
3. Configure Cloudinary or S3 credentials for permanent document storage.
4. Add OAuth credentials for Google login.
5. Deploy `apps/web` to Vercel and `apps/api` to Render/Fly/AWS.
6. Put the API behind HTTPS, enable CORS for your frontend domain, and configure rate-limit storage with Redis.

## Accessibility

The UI is designed around WCAG-minded contrast, keyboard navigability, responsive layouts, mode switching, dyslexia-friendly fonts, text spacing controls, focus reading, and reduced-distraction reader surfaces.

## Implementation Status

This repository contains a complete production-oriented scaffold: all requested pages, a responsive Next.js UI, 3D landing animation, Zustand reader customization, Express API routes, Prisma schema, authentication endpoints, upload/search/annotation/AI/admin route foundations, and deployment notes.

Before handling real user files in production, replace the development storage and text extraction placeholders with Cloudinary/S3, document parsing workers, OCR processing, and signed private file access.
