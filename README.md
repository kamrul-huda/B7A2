# B7A2 — DevPulse API

A TypeScript backend REST API for an internal issue tracking platform built with Node.js, Express, and PostgreSQL.

---

## ✅ Features

- **User Authentication** — Registration and login with JWT tokens
- **Password Security** — Hashed passwords using bcryptjs
- **Role-Based Access Control** — `contributor` and `maintainer` user roles
- **Issue Management** — Create, read, update, delete, and status change for issues
- **Metrics Dashboard** — Maintainer-only aggregation endpoint
- **Native SQL** — Uses raw `pg` queries with PostgreSQL
- **Module-based architecture** — Clear feature separation for users, issues, and metrics
- **Query logging** — Database queries are recorded to `logger.txt`

---

## 🧰 Technology Stack

| Technology        | Purpose                         |
| ----------------- | ------------------------------- |
| Node.js           | Runtime environment             |
| TypeScript        | Type-safe development           |
| Express           | HTTP server framework           |
| PostgreSQL        | Relational database             |
| pg                | PostgreSQL client               |
| bcryptjs          | Password hashing                |
| jsonwebtoken      | JWT authentication              |
| http-status-codes | Semantic HTTP status constants  |
| cors              | Cross-origin resource sharing   |
| dotenv            | Environment variable management |
| ts-node-dev       | Development server auto-reload  |

---

## 📁 Project Structure

```
B7A2/
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── config/
│   │   └── index.ts
│   ├── db/
│   │   └── index.ts
│   ├── logger.ts
│   ├── middleware/
│   │   └── auth.middleware.ts
│   ├── modules/
│   │   ├── issues/
│   │   │   ├── issue.controller.ts
│   │   │   ├── issue.interface.ts
│   │   │   ├── issue.router.ts
│   │   │   ├── issue.service.ts
│   │   │   └── issue.validator.ts
│   │   ├── metrics/
│   │   │   ├── metrics.controller.ts
│   │   │   ├── metrics.interface.ts
│   │   │   ├── metrics.router.ts
│   │   │   └── metrics.service.ts
│   │   └── users/
│   │       ├── user.controller.ts
│   │       ├── user.interface.ts
│   │       ├── user.router.ts
│   │       └── user.service.ts
│   ├── types/
│   │   └── index.ts
│   └── utilities/
│       └── sendResponse.ts
├── logger.txt
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🚀 Setup & Installation

### Prerequisites

- Node.js v18+ (v22 recommended)
- PostgreSQL 14+ running locally or remotely
- npm v8+

### Install dependencies

```bash
npm install
```

### Configure environment variables

```bash
copy .env.example .env
```

Update `.env` with your actual values:

```env
PORT=4000
DATABASE_URL=postgresql://your_user:your_password@localhost:5432/devpulse
JWT_SECRET=your_super_secret_jwt_key_here
BCRYPT_SALT_ROUNDS=10
```

### Initialize the database

```bash
npm run init-db
```

### Start development

```bash
npm run dev
```

### Build for production

```bash
npm run build
npm start
```

---

## 📦 Environment Variables

| Variable             | Description                      | Default  |
| -------------------- | -------------------------------- | -------- |
| `PORT`               | API listening port               | `4000`   |
| `DATABASE_URL`       | PostgreSQL connection string     | required |
| `JWT_SECRET`         | JWT signing secret               | required |
| `BCRYPT_SALT_ROUNDS` | Salt rounds for bcryptjs hashing | `10`     |

---

## 🗄️ Database Schema

### `users`

| Column       | Type        | Constraints                      |
| ------------ | ----------- | -------------------------------- |
| `id`         | SERIAL      | PRIMARY KEY                      |
| `name`       | TEXT        | NOT NULL                         |
| `email`      | TEXT        | NOT NULL UNIQUE                  |
| `password`   | TEXT        | NOT NULL                         |
| `role`       | TEXT        | NOT NULL DEFAULT `'contributor'` |
| `created_at` | TIMESTAMPTZ | NOT NULL DEFAULT NOW()           |
| `updated_at` | TIMESTAMPTZ | NOT NULL DEFAULT NOW()           |

### `issues`

| Column        | Type        | Constraints                   |
| ------------- | ----------- | ----------------------------- |
| `id`          | SERIAL      | PRIMARY KEY                   |
| `title`       | TEXT        | NOT NULL                      |
| `description` | TEXT        | NOT NULL                      |
| `type`        | TEXT        | NOT NULL                      |
| `status`      | TEXT        | NOT NULL DEFAULT `'open'`     |
| `reporter_id` | INTEGER     | NOT NULL REFERENCES users(id) |
| `created_at`  | TIMESTAMPTZ | NOT NULL DEFAULT NOW()        |
| `updated_at`  | TIMESTAMPTZ | NOT NULL DEFAULT NOW()        |

---

## 🌐 API Endpoints

### Auth

| Method | Endpoint           | Description       | Auth required |
| ------ | ------------------ | ----------------- | ------------- |
| POST   | `/api/auth/signup` | Register new user | No            |
| POST   | `/api/auth/login`  | User login        | No            |

### Issues

| Method | Endpoint                 | Description         | Auth required    |
| ------ | ------------------------ | ------------------- | ---------------- |
| GET    | `/api/issues`            | List all issues     | Yes              |
| GET    | `/api/issues/:id`        | Get issue by ID     | Yes              |
| POST   | `/api/issues`            | Create issue        | Yes              |
| PATCH  | `/api/issues/:id`        | Update issue        | Yes (maintainer) |
| PATCH  | `/api/issues/:id/status` | Change issue status | Yes (maintainer) |
| DELETE | `/api/issues/:id`        | Delete issue        | Yes (maintainer) |

### Metrics

| Method | Endpoint       | Description                      | Auth required    |
| ------ | -------------- | -------------------------------- | ---------------- |
| GET    | `/api/metrics` | Aggregated issue/user statistics | Yes (maintainer) |

---

## 📝 Logging

- `logger.txt` stores database query logs and runtime entries.
- `src/logger.ts` handles writing timestamped log lines.
- Every SQL query executed through the `pg` pool is recorded in `logger.txt`.

---

## 💡 Notes

- If you see `EADDRINUSE`, another process is already using the configured `PORT`.
- Use `npm run init-db` after updating `DATABASE_URL` to create database tables.
- Keep `logger.txt` in the project root for query logging and debugging.
