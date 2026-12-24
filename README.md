# Medium Hub — Backend

A scalable REST API powering **Medium Hub**, a full-stack blogging platform inspired by Medium. The backend handles authentication, authorization, blog management, user profiles, categories, comments, likes, bookmarks, and administrative operations.

Built with Node.js, Express.js, TypeScript, PostgreSQL, and Prisma ORM.

## Overview

Medium Hub provides a platform where readers can discover and interact with published articles, writers can create and manage their content, and administrators can manage platform resources.

The backend is designed with a modular architecture, centralized error handling, request validation, and role-based access control.

## Key Features

### Authentication & Authorization
- User registration and login.
- Session and token-based authentication through the configured authentication system.
- Role-based access control.
- Protected routes and resource ownership verification.

### Blog Management
- Create, update, publish, and delete blogs.
- Save and manage draft articles.
- Retrieve published blogs.
- Search, filter, sort, and paginate blog listings.
- Retrieve featured blogs and blog details.

### User Management
- Retrieve public author profiles.
- Manage user profiles.
- Manage user roles and account status.
- Activate or suspend user accounts.

### Engagement
- Like and bookmark blogs.
- Add comments and replies.
- Retrieve blog interactions.

### Category Management
- Create, update, and delete categories.
- Retrieve available categories.
- Retrieve blogs by category.

### Administration
- View platform statistics.
- Manage users and roles.
- Manage blogs and categories.
- Moderate comments.
- Feature selected blogs.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| TypeScript | Type-safe development |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and schema management |
| Better Auth | Authentication |
| JWT | Token-based authentication where applicable |
| Zod | Request validation |
| npm | Package management |

## Project Architecture

The backend follows a modular structure to keep business logic organized and maintainable.

```text
medium-hub-server/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
│
├── src/
│   ├── config/
│   ├── lib/
│   ├── middlewares/
│   ├── error-helpers/
│   ├── utils/
│   │
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── blogs/
│   │   ├── categories/
│   │   ├── comments/
│   │   ├── likes/
│   │   └── bookmarks/
│   │
│   ├── routes/
│   ├── app.ts
│   └── server.ts
│
├── .env.example
├── package.json
└── tsconfig.json
```

### Architecture Principles

- **Modular design:** Features are separated into independent modules.
- **Separation of concerns:** Routes, controllers, services, and data access responsibilities are kept separate.
- **Centralized error handling:** Consistent error responses across the API.
- **Input validation:** Request data is validated before processing.
- **Backend authorization:** Permissions and ownership are verified on the server.

## User Roles & Permissions

| Role | Permissions |
|---|---|
| Guest | Browse published blogs, search content, and view public author profiles. |
| User | Guest permissions, plus manage own blogs, like, bookmark, comment, and update own profile. |
| Admin | Manage users, roles, categories, blogs, and comments. |

**Note:** Guest is an unauthenticated visitor, not a database role. The database roles are `USER` and `ADMIN`. All authorization rules are enforced by the backend.

## API Documentation

**Base URL**

```text
/api/v1
```

### Public Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | API health check |
| GET | `/blogs` | Retrieve published blogs |
| GET | `/blogs/:slug` | Retrieve blog details |
| GET | `/blogs/featured` | Retrieve featured blogs |
| GET | `/categories` | Retrieve categories |
| GET | `/categories/:slug/blogs` | Retrieve blogs by category |
| GET | `/users/:username` | Retrieve public author profile |

### Authenticated User Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/blogs` | Create a blog or draft |
| PATCH | `/blogs/:id` | Update own blog |
| DELETE | `/blogs/:id` | Delete own blog |
| POST | `/blogs/:blogId/like` | Like a blog |
| POST | `/blogs/:blogId/bookmark` | Bookmark a blog |
| POST | `/blogs/:blogId/comments` | Add a comment |

### Admin Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/users` | Retrieve users |
| POST | `/categories` | Create a category |

**Note:** This is a high-level API overview. The complete endpoint list, request parameters, response formats, and authentication requirements should be documented alongside the implemented routes. Authentication endpoints may be handled directly by Better Auth.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (LTS recommended)
- npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone <BACKEND_REPOSITORY_URL>
cd medium-hub-server
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
NODE_ENV=development
PORT=5000

DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"

FRONTEND_URL="http://localhost:3000"
```

Add any additional authentication secrets or provider configuration required by your implementation.

Never commit real credentials or secret keys to the repository.

### 4. Set Up the Database

Generate the Prisma Client:

```bash
npx prisma generate
```

Apply database migrations:

```bash
npx prisma migrate dev
```

If a seed script is configured, execute it using the command defined in `package.json`.

### 5. Start the Development Server

```bash
npm run dev
```

The API should now be available at:

```text
http://localhost:5000
```

API base URL:

```text
http://localhost:5000/api/v1
```

The actual port depends on your environment configuration.

## Available Scripts

The following are common commands. Check `package.json` for the exact scripts configured in this repository.

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the application |
| `npm run start` | Start the production server |
| `npx prisma generate` | Generate Prisma Client |
| `npx prisma migrate dev` | Create and apply development migrations |
| `npx prisma studio` | Open Prisma Studio |

## Environment Variables

| Variable | Description |
|---|---|
| `NODE_ENV` | Application environment |
| `PORT` | Backend server port |
| `DATABASE_URL` | PostgreSQL connection string |
| `FRONTEND_URL` | Frontend origin allowed by CORS |

Additional environment variables may be required depending on the authentication configuration.

## Security & Best Practices

The backend follows these security principles:

- Validate request bodies and query parameters using Zod.
- Verify authentication before accessing protected resources.
- Enforce role-based permissions on the backend.
- Verify resource ownership before allowing updates or deletion.
- Prevent users from assigning themselves administrative privileges.
- Store sensitive configuration in environment variables.
- Configure CORS for trusted frontend origins.
- Avoid exposing internal errors and stack traces in production.
- Use centralized error handling for consistent API responses.

## Deployment

The backend can be deployed using platforms such as Render or Railway.

Recommended deployment workflow:

1. Set up a production PostgreSQL database.
2. Configure production environment variables.
3. Deploy the backend application.
4. Apply Prisma migrations to the production database.
5. Configure CORS with the deployed frontend origin.
6. Verify authentication, API endpoints, and database connectivity.
7. Test role-based access and resource permissions.

## Related Project

**Frontend:** Medium Hub Client

The frontend is maintained in a separate repository and communicates with this backend through REST API endpoints.

## Author

**MD. Mashur Rahman Rifat**

- Portfolio: https://rifat-dev-portfolio.vercel.app
- GitHub: https://github.com/rifat-54
- LinkedIn: https://www.linkedin.com/in/md-mashur-rahaman-rifat-28a61640b

---

*Medium Hub — Built to make writing, sharing, and discovering ideas easier.*