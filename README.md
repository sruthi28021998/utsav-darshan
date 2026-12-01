# Utsav Darshan - City Festival & Cultural Calendar Platform

A crowdsourced web platform where citizens, organizers and communities list and discover local festivals, melas, yatras, temple events and cultural programs in one place. Contributors submit events, admins verify them before publishing, and visitors browse them through list, monthly and weekly calendar views.

Built as part of the Unified Mentor internship.

## Live Demo

- Live site: <https://utsav-darshan-eight.vercel.app>
- Backend health check: <https://utsav-darshan-api.onrender.com>/api/health
- GitHub repository: <https://github.com/sruthi28021998/utsav-darshan.git>
- Demo video: <https://drive.google.com/file/d/1rL9CiSFeB7UvNQZkh2OqFFUQtSmKGTgd/view?usp=sharing>

> The backend runs on a free Render plan, so the first load can take up to a minute.

## Demo Login Credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@utsav.com | Admin@123 |
| Contributor | ravi@test.com | 123456 |

You can also create your own contributor account from the **Register** page.

**How to check the output**

1. Log in as the contributor, open **Submit Event**, fill in the form, click the map to set the venue, and submit. The event is saved as `pending`.
2. Log out and log in as the admin, then open **Admin**.
3. Approve the pending event under **Events**.
4. Open the home page and see the event listed. Switch between **List**, **Month** and **Week** views.
5. Open the event to see its details and map. Try **Save**, **Share** and **Report**.
6. As admin, check the dashboard statistics, reports, categories and recent activity.

## Features

**Visitors**
- City-wise event listings with search by event name or city
- Filters by city and category, with pagination
- List, monthly and weekly calendar views
- Ongoing, upcoming, past and cancelled labels
- Event detail page with poster, description, cultural significance and venue map
- Save, share and report an event

**Contributors**
- Register and log in
- Submit events with poster upload (JPG, PNG or WEBP, up to 2 MB)
- Pick the venue location on an interactive map
- Track submission status in My Submissions
- Edit or cancel their own events (edited events go back for review)

**Admin**
- Approve, reject, cancel, edit or delete events
- Manage event categories
- Handle abuse and misinformation reports
- Dashboard with live events, pending events, users, reports, total views and saves
- Events per city, most viewed events and a recent activity log

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), Tailwind CSS, React Router, Axios |
| Maps | Leaflet, OpenStreetMap |
| Backend | Node.js, Express, REST APIs |
| Database | MongoDB Atlas, Mongoose |
| Auth and security | JWT, bcryptjs, helmet, express-rate-limit, express-validator, CORS |
| File upload | multer |
| Deployment | Vercel (client), Render (server), MongoDB Atlas (database) |

## Project Structure

```
utsav-darshan/
├── server/
│   ├── models/        User, Event, Category, Report, Activity
│   ├── middleware/    auth.js, upload.js, validate.js
│   ├── routes/        auth, events, admin, categories, reports
│   ├── utils/         log.js
│   ├── server.js
│   └── seedAdmin.js
├── client/
│   └── src/
│       ├── components/  Navbar, EventCard, CalendarView, MapPicker
│       ├── pages/       Home, EventDetail, Login, Register, SubmitEvent, Admin
│       ├── api.js
│       └── AuthContext.jsx
├── docs/              PRD, technical documentation, project report
└── README.md
```

## Getting Started (Local Setup)

**Prerequisites:** Node.js 18 or later, npm, Git, and a MongoDB Atlas account (or a local MongoDB).

**1. Clone the repository**

```bash
git clone <your-github-link>
cd utsav-darshan
```

**2. Set up the backend**

```bash
cd server
npm install
```

Create `server/.env` (see the table below), then run:

```bash
npm run seed
npm run dev
```

The seed command creates the admin account. The server runs at `http://localhost:5000`.

**3. Set up the frontend** (in a second terminal)

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## Environment Variables

**server/.env**

| Variable | Description |
|---|---|
| PORT | Server port, for example 5000 |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Long random string used to sign tokens |
| ADMIN_EMAIL | Admin email created by the seed script |
| ADMIN_PASSWORD | Admin password created by the seed script |
| CLIENT_URL | Allowed frontend origin, for example http://localhost:5173 |

Example (use your own values):

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/utsav_darshan?retryWrites=true&w=majority
JWT_SECRET=<long-random-string>
ADMIN_EMAIL=admin@utsav.com
ADMIN_PASSWORD=Admin@123
CLIENT_URL=http://localhost:5173
```

**client (production only)**

| Variable | Description |
|---|---|
| VITE_API_URL | Deployed backend URL, without a trailing slash |

## API Overview

| Group | Endpoints | Access |
|---|---|---|
| Auth | POST /api/auth/register, POST /api/auth/login | Public |
| Events | GET /api/events, GET /api/events/cities, GET /api/events/:id, POST /api/events/:id/save | Public |
| Events (user) | POST /api/events, PUT /api/events/:id, PATCH /api/events/:id/cancel, GET /api/events/mine, POST /api/events/upload | Logged in |
| Categories | GET /api/categories (public), POST and DELETE (admin) | Mixed |
| Reports | POST /api/reports | Public |
| Admin | /api/admin/stats, /activity, /events, /reports | Admin only |

The full reference is in `docs/TECHNICAL_DOCUMENTATION.md`.

## Deployment

1. **Database:** MongoDB Atlas cluster with a database user and network access allowed.
2. **Backend (Render):** root directory `server`, build command `npm install`, start command `npm start`, and the server environment variables above.
3. **Frontend (Vercel):** root directory `client`, with `VITE_API_URL` set to the Render URL. `client/vercel.json` sends all routes to the single-page app.
4. Set `CLIENT_URL` on Render to the Vercel URL.

## Documentation

- `docs/PRD.md` - product requirements
- `docs/TECHNICAL_DOCUMENTATION.md` - architecture, data models, API and deployment


## Known Limitations

- Uploaded posters are stored on the server disk, which free hosting can erase on restart.
- Save is a counter, not a per-user saved list.
- English only, with no password reset or email notifications.

## Future Enhancements

- Mobile application
- Multi-language support
- Event reminders and notifications
- User reviews and photos
- Integration with tourism departments
- AI-based personalized event suggestions
- Offline printable city festival calendars

## Author

[Balabhadruni Venkata Lakshmi Sruthi]