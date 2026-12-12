# AWS Cloud Practitioner (CLF-C02) Review & Practice Exam Hub

Full-stack study hub, Markdown reviewer library, official study track, and practice exam generator targeting **Azure Free Tier** (Azure Static Web Apps + Azure App Service F1 + Azure SQL Database Free Serverless).

## Tech Stack

- **Frontend (`client/`):** React + Vite + TypeScript + Tailwind CSS v4 + `react-markdown` + `remark-gfm` + React Router
- **Backend (`src/`):** C# 15 / .NET 11 + ASP.NET Core 11.0 Web API + EF Core 11 (SQL Server with `EnableRetryOnFailure()`) + Built-in OpenAPI & Swagger UI + JWT Bearer Auth + Built-in Rate Limiting
- **Tests (`tests/`):** xUnit test suite (`Review.Api.Tests`)

## Repository Structure

```text
.
├── .github/workflows/        # CI pipeline for .NET 11 backend and Vite frontend
├── .vscode/                  # Editor settings
├── client/                   # React + Vite + TypeScript + Tailwind frontend
├── docs/                     # Architecture and workflow Mermaid diagrams
├── scripts/                  # Local dev helper scripts
├── src/
│   ├── Review.Core/       # Domain entities, enums, options, and interfaces
│   ├── Review.Infrastructure/ # EF Core 11 DbContext, migrations, JWT, and seeder
│   └── Review.Api/        # ASP.NET Core 11.0 Web API entry point and extensions
├── tests/
│   └── Review.Api.Tests/  # Unit and integration tests
├── .editorconfig
├── .gitignore
├── Review.sln
└── README.md
```

## Local Development Setup

### 1. Configure Backend Local Settings (Optional for Health Check, Required for DB/Auth)

Copy the example file (note that `appsettings.Development.json` is gitignored):

```powershell
Copy-Item src/Review.Api/appsettings.Development.example.json src/Review.Api/appsettings.Development.json
```

Update `ConnectionStrings:DefaultConnection`, `Jwt:SigningKey` (at least 32 characters), and `AdminSeed` credentials as needed, or supply them via environment variables / `dotnet user-secrets`.

### 2. Apply EF Core Migrations (when SQL Server / Azure SQL is configured)

```powershell
dotnet ef database update --project src/Review.Infrastructure --startup-project src/Review.Api
```

### 3. Run Both Servers Locally

Open two terminals from the repository root:

**Terminal 1 - ASP.NET Core 11.0 Web API (`http://localhost:5000`):**

```powershell
dotnet run --project src/Review.Api
```

- Health check: `http://localhost:5000/api/health`
- OpenAPI JSON: `http://localhost:5000/openapi/v1.json`
- Swagger UI: `http://localhost:5000/swagger`

**Terminal 2 - React + Vite Frontend (`http://localhost:5173`):**

```powershell
cd client
npm run dev
```

- User Dashboard: `http://localhost:5173/`
- Admin Dashboard: `http://localhost:5173/admin`
- API requests to `/api/*` are proxied automatically to `http://localhost:5000` via `client/vite.config.ts`.
