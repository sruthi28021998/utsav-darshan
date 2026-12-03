# Utsav Darshan - Technical Documentation

## 1. Overview
Utsav Darshan is a MERN-stack web application that provides a crowdsourced, admin-moderated calendar of city-level festivals and cultural events.

- Frontend: React (Vite), Tailwind CSS, React Router, Axios, Leaflet
- Backend: Node.js, Express, REST APIs
- Database: MongoDB Atlas (Mongoose)
- Hosting: Vercel (client), Render (server), MongoDB Atlas (database)

## 2. Architecture
Browser (React SPA) -> REST API (Express) -> Mongoose -> MongoDB Atlas

- The client sends JSON requests to `/api/...` with the JWT in the `Authorization: Bearer <token>` header.
- The server validates input, checks the user's role, runs the business logic, and returns JSON.
- Uploaded posters are saved in `server/uploads` and served at `/uploads/<file>`.

## 3. Folder Structure
```
utsav-darshan/
├── server/
│   ├── models/        User, Event, Category, Report, Activity
│   ├── middleware/    auth.js, upload.js, validate.js
│   ├── routes/        auth, events, admin, categories, reports
│   ├── utils/         log.js
│   ├── server.js
│   ├── seedAdmin.js
│   └── seedEvents.js
├── client/
│   └── src/
│       ├── components/  Navbar, EventCard, CalendarView, MapPicker
│       ├── pages/       Home, EventDetail, Login, Register, SubmitEvent, Admin
│       ├── api.js
│       └── AuthContext.jsx
├── docs/
└── README.md
```

## 4. Setup
Prerequisites: Node.js 18 or later, npm, a MongoDB Atlas account (or local MongoDB), Git.

```
cd server
npm install
npm run seed
npm run seed:events
npm run dev

cd client
npm install
npm run dev
```
Frontend: http://localhost:5173. Backend: http://localhost:5000.

`npm run seed` creates the admin account. `npm run seed:events` adds sample approved events.

## 5. Environment Variables

**server/.env**

| Variable | Purpose |
|---|---|
| PORT | Server port (default 5000) |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret used to sign tokens |
| ADMIN_EMAIL | Admin email created by the seed script |
| ADMIN_PASSWORD | Admin password created by the seed script |
| CLIENT_URL | Allowed frontend origin for CORS |

**client (production only)**

| Variable | Purpose |
|---|---|
| VITE_API_URL | Deployed backend URL, without a trailing slash |

## 6. Data Models

**User:** name, email (unique), password (bcrypt hash), contact, role (`user` or `admin`), timestamps.

**Event:** name, city, state, location, lat, lng, category, startDate, endDate, description, significance, poster, status (`pending`, `approved`, `rejected`, `cancelled`), contributor (User), saves, views, timestamps.

**Category:** name (unique).

**Report:** event (Event), reason, resolved, timestamps.

**Activity:** action, user, event, meta, timestamps.

## 7. API Reference

Responses are JSON. Errors return `{ "message": "..." }`.

### Auth
| Method | Path | Body | Access |
|---|---|---|---|
| POST | /api/auth/register | name, email, password, contact | Public |
| POST | /api/auth/login | email, password | Public |

Both return `{ token, user }`.

### Events
| Method | Path | Description | Access |
|---|---|---|---|
| GET | /api/events | Query: city, q, category, from, to, page, limit | Public |
| GET | /api/events/cities | Cities with public events | Public |
| GET | /api/events/mine | Logged-in user's events | User |
| GET | /api/events/:id | Event detail, increments views | Public |
| POST | /api/events/:id/save | Increments save count | Public |
| POST | /api/events/upload | Multipart field `poster`, returns `{ url }` | User |
| POST | /api/events | Submit event, status starts as pending | User |
| PUT | /api/events/:id | Edit own event, status returns to pending | Owner |
| PATCH | /api/events/:id/cancel | Cancel own event | Owner |

### Categories
| Method | Path | Access |
|---|---|---|
| GET | /api/categories | Public |
| POST | /api/categories | Admin |
| DELETE | /api/categories/:id | Admin |

### Reports
| Method | Path | Body | Access |
|---|---|---|---|
| POST | /api/reports | event, reason | Public |

### Admin
| Method | Path | Description |
|---|---|---|
| GET | /api/admin/stats | Counts, views, saves, events per city, top events |
| GET | /api/admin/activity | Latest 30 activity entries |
| GET | /api/admin/events | List events, optional `status` query |
| PATCH | /api/admin/events/:id/status | Set status |
| PUT | /api/admin/events/:id | Edit event |
| DELETE | /api/admin/events/:id | Delete event |
| GET | /api/admin/reports | Open reports |
| PATCH | /api/admin/reports/:id/resolve | Resolve a report |

All admin routes require an admin token.

## 8. Authentication and Authorization
1. Passwords are hashed with bcrypt before storage.
2. Login returns a JWT (valid 7 days) containing the user id and role.
3. `protect` middleware verifies the token. `adminOnly` middleware checks that the role is `admin`.
4. The React app stores the token in local storage. A 401 response clears it and redirects to login.

## 9. Moderation Workflow
1. A contributor submits an event, which is saved as `pending`.
2. The admin approves it (`approved`) or rejects it (`rejected`).
3. Only `approved` and `cancelled` events are public.
4. If a contributor edits an event, it returns to `pending`.
5. A contributor can cancel an event, and it stays visible with a cancelled label.
6. Visitors can report an event, and the admin resolves the report.
7. Each action is written to the Activity log.

## 10. Security Measures
- bcrypt password hashing and JWT authentication
- Role-based access control for admin routes
- express-validator input validation on register, login and event routes
- helmet security headers and CORS limited to CLIENT_URL
- Rate limiting on all API routes, stricter on auth routes
- Escaped search input to prevent regex injection
- Image uploads limited to JPG, PNG and WEBP, maximum 2 MB
- Secrets stored in environment variables and excluded from Git

## 11. Performance
- Pagination on the list view
- Calendar views request only the visible date range
- Debounced search input
- Lazy-loaded images
- Index on the city field

## 12. Deployment
1. **Database:** create a MongoDB Atlas cluster, add a database user, and allow network access.
2. **Backend (Render):** root directory `server`, build command `npm install`, start command `npm start`, and set the server environment variables.
3. **Frontend (Vercel):** root directory `client`, and set `VITE_API_URL` to the Render URL. `client/vercel.json` rewrites all routes to the single-page app.
4. Set `CLIENT_URL` on Render to the Vercel URL.

## 13. Testing
Manual test cases cover registration, login, validation, event submission, upload limits, admin approval, search, calendar views, edit, cancel, reports, categories and the admin dashboard. See the project report, section 13.

## 14. Known Limitations
- Poster files are stored on the server disk and can be erased when a free hosting instance restarts. The event card shows a placeholder when a poster is missing.
- The save feature is a counter, not a per-user list.
- English only, with no password reset or email notifications.

## 15. Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| "Couldn't load events" | Backend not running, or VITE_API_URL is wrong. Fix it and redeploy the client. |
| CORS error in browser console | CLIENT_URL on the server does not match the frontend URL exactly. |
| MongoDB authentication error | Wrong username or password in MONGO_URI. |
| Cannot connect to MongoDB | Atlas Network Access does not allow the server's IP. |
| 404 on page refresh | `client/vercel.json` rewrite is missing. |
| Login fails after deployment | Run `npm run seed` against the same Atlas database. |