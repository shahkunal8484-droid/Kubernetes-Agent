# Project documentation

The current implementation is a runnable foundation only:

- `backend/` provides FastAPI configuration, CORS, logging, and the health check.
- `frontend/` provides a Next.js landing page, Axios client, and React Query provider.
- `docker-compose.yml` runs both applications locally.

The Kubernetes and AI packages are placeholders. Cluster access, AI requests, authentication, realtime updates, and investigation endpoints are intentionally outside this foundation.
