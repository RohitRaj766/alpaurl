# AlpaURL Monorepo & Microservices Architecture

## Monorepo Layout
- **`apps/frontend`**: Next.js 15 + React 19 + Tailwind CSS v4 + TanStack Query + shadcn/ui.
- **`apps/gateway`**: Express.js Central API Gateway + Route Reverse Proxying.
- **`apps/auth-service`**: Microservice managing user authentication & sessions.
- **`apps/url-service`**: Microservice managing URL shortening, custom slugs & link lifecycle.
- **`apps/analytics-service`**: Microservice tracking click telemetry and aggregate reporting.
- **`apps/analytics-worker`**: BullMQ async worker process for processing high-throughput click event queues.

## Mandatory Service Layer Tiering
Each microservice strictly abides by the 4-tier pattern:
`Controller` -> `Service` -> `Repository` -> `Prisma/DB`

### Layer Responsibility Matrix:
- **Controller**: Only handles HTTP requests/responses, request validation, and status code mapping.
- **Service**: Encapsulates 100% of business logic, validations, domain rules. Has zero awareness of HTTP req/res objects.
- **Repository**: Encapsulates 100% of database / Prisma access methods. Free of business rules.
- **Prisma ORM**: Direct interface with PostgreSQL databases.

## Infrastructure Stack
- **PostgreSQL**: Primary relational data storage with isolated DB instances (`alpaurl_auth`, `alpaurl_url`, `alpaurl_analytics`).
- **Redis & BullMQ**: Cache & async background queue processing.
- **NGINX**: Edge reverse proxy routing to frontend and API gateway.
- **Docker Compose**: Containerized local environment orchestrating all services.
