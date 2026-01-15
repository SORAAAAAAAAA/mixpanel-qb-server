# Mixpanel Query Builder Server

A RESTful API server for the Mixpanel Query Builder application. Built with Express.js, TypeScript, and PostgreSQL (Supabase).

## Tech Stack

- **Runtime**: Node.js 20
- **Framework**: Express.js 5
- **Language**: TypeScript
- **Database**: PostgreSQL (Supabase)
- **ORM**: Knex.js
- **Security**: Helmet, CORS
- **Containerization**: Docker & Docker Compose

## Project Structure

```
mixpanel-qb-server/
├── src/
│   ├── api/
│   │   └── users/
│   │       ├── users.controller.ts   # Request handlers
│   │       ├── users.service.ts      # Business logic
│   │       ├── users.repository.ts   # Database queries
│   │       └── users.route.ts        # Route definitions
│   ├── db/
│   │   └── connection.ts             # Database connection
│   └── index.ts                      # App entry point
├── migrations/
│   └── create_mixpanel_profiles.ts   # Database schema
├── seeds/
│   └── seed_users.ts                 # Fake user data generator
├── knexfile.ts                       # Knex configuration
├── Dockerfile
├── docker-compose.yml
└── package.json
```

## API Endpoints

| Method | Endpoint      | Description              |
| ------ | ------------- | ------------------------ |
| GET    | `/api/users`  | Fetch all user profiles  |
| GET    | `/health`     | Health check endpoint    |

## Database Schema

### `mixpanel_profiles` Table

| Column              | Type         | Description                          |
| ------------------- | ------------ | ------------------------------------ |
| `distinct_id`       | UUID (PK)    | Unique user identifier               |
| `name`              | VARCHAR(255) | User's full name                     |
| `email`             | VARCHAR(255) | User's email address                 |
| `avatar`            | TEXT         | Avatar image URL                     |
| `city`              | VARCHAR(255) | User's city                          |
| `region`            | VARCHAR(255) | User's state/region                  |
| `country_code`      | VARCHAR(100) | Country code                         |
| `os`                | VARCHAR(50)  | Operating system (Android, iOS, etc) |
| `custom_attributes` | JSONB        | Flexible custom data (age, etc.)     |
| `created_at`        | TIMESTAMP    | Record creation time                 |
| `updated_at`        | TIMESTAMP    | Record update time                   |

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database (or Supabase account)
- Docker (optional, for containerized deployment)

### Environment Variables

Create `.env.development` and `.env.production` files:

```env
PORT=3001
DATABASE_URL=postgresql://user:password@host:port/database
FRONTEND_URL=http://localhost:3000
```

### Local Development

```bash
# Install dependencies
npm install

# Run database migrations
npm run migrate:dev

# Seed the database with fake users
npm run seed:dev

# Start development server (with hot reload)
npm run dev
```

The server will start at `http://localhost:3001`.

### Production Build

```bash
# Build TypeScript to JavaScript
npm run build

# Run migrations
npm run migrate

# Seed database
npm run seed

# Start production server
npm run start
```

## Docker Deployment

### Build and Run

```bash
# Build and start the container
docker compose build --no-cache && docker compose up

# Or run in detached mode
docker compose up -d --build
```

The Docker container will:
1. Build the TypeScript code
2. Run database migrations
3. Seed the database
4. Start the production server on port 3001

### Stop the Container

```bash
docker compose down
```

## Available Scripts

| Script          | Description                                |
| --------------- | ------------------------------------------ |
| `npm run dev`   | Start development server with hot reload   |
| `npm run build` | Compile TypeScript to `dist/`              |
| `npm run start` | Start production server                    |
| `npm run migrate`     | Run migrations (production)          |
| `npm run migrate:dev` | Run migrations (development)         |
| `npm run seed`        | Seed database (production)           |
| `npm run seed:dev`    | Seed database (development)          |

## Seed Data

The seeder generates 100 fake user profiles using Faker.js with:
- Realistic names, emails, and avatars
- Random locations (city, region, country)
- Operating systems (Android, iOS, Windows, MacOS)
- Custom attributes:
  - Age (18-80)
  - Credit score (300-850)
  - Net worth (1K - 1M USD)
  - Connected accounts (0-10)
  - Products (crypto, brokerage, banking, loans)
  - Geo source

## License

ISC
