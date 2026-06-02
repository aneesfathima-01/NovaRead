# NovaRead API

Express API for authentication, document storage, reader preferences, annotations, search, AI reading tools, analytics, and admin reporting.

## Key Routes

- `GET /health`
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `GET /api/auth/me`
- `GET /api/documents?q=term`
- `POST /api/documents/upload`
- `PATCH /api/documents/:id`
- `PUT /api/reader/preferences`
- `POST /api/reader/sessions`
- `GET /api/annotations/:documentId`
- `POST /api/annotations`
- `POST /api/ai/reading-assistant`
- `GET /api/search?q=term`
- `GET /api/admin/overview`

## Security

The server includes Helmet, CORS, JSON body limits, JWT authentication, role-gated admin routes, upload size limits, and rate limiting. For production, back rate limiting with Redis and store files in Cloudinary or S3 instead of the development storage placeholder.
