# IncidentFlow — MERN Incident Tracking Dashboard

**IncidentFlow** is a full-stack incident tracking dashboard built for Cloud/DevOps teams to log, monitor, filter, and resolve service incidents in real time. Built as a 72-hour Software Developer Intern assessment for **Frigga Cloud Labs**, the project emphasizes clean REST API design, schema validation, real MongoDB persistence, and documented AI-assisted development using the **CodeZero** VS Code extension.

---

## Features
- **Live Summary Metrics:** Real-time stats bar displaying `Total`, `Open`, `Critical Active`, and `Resolved` incident counts.
- **Full CRUD Operations:** Create, view, update, and delete incidents with persistent `assignee` and `rootCauseNotes` fields.
- **Search & Multi-Filter:** Case-insensitive search across title/service combined with status and severity dropdown filters.
- **Validation & Error Handling:** Client-side form validation plus centralized Express middleware mapping Mongoose `ValidationError` and `CastError` responses to HTTP `400`.
- **Automated Backend Tests:** Built-in Node.js test suite (`node:test`) covering filtering, stats calculation, route ordering, and error handling.

---

## Tech Stack
- **Frontend:** React.js (Vite), Axios, CSS3
- **Backend:** Node.js, Express.js, Mongoose
- **Database:** MongoDB (local)
- **Testing:** Node.js built-in test runner (`node --test`)
- **AI Workflow:** CodeZero VS Code Extension

---

## Project Structure
```text
Frigga/
├── client/                  # React + Vite frontend
│   └── src/
│       ├── components/      # StatsBar, FilterBar, IncidentForm, IncidentList
│       ├── services/        # api.js (Axios client)
│       ├── App.jsx
│       └── App.css
├── server/                  # Express + MongoDB backend
│   ├── config/db.js         # MongoDB connection
│   ├── controllers/         # incidentController.js
│   ├── middleware/          # errorHandler.js
│   ├── models/Incident.js   # Mongoose schema
│   ├── routes/incidents.js  # REST routes (/stats before /:id)
│   ├── test/                # incidentApi.test.js
│   ├── .env.example
│   └── server.js
├── Screenshots/
└── README.md
```



Screenshots

## Screenshots

### Dashboard Overview
<img width="959" height="472" alt="Dashboard" src="https://github.com/user-attachments/assets/e3d923d4-f0ec-4d39-950a-a85f54e3beb2" />


### Incident List & Status Badges
<img width="953" height="475" alt="Screenshot 2026-12-29 025457" src="https://github.com/user-attachments/assets/6a4a24c4-b78a-4bc6-a6d1-6b529d4a369c" />

### Create / Edit Incident Form
<img width="959" height="475" alt="Screenshot 2026-12-29 025503" src="https://github.com/user-attachments/assets/aba63853-32f6-43b7-a1de-c030a332012a" />


### MongoDB Persistence (Compass)
<img width="738" height="533" alt="Screenshot 2026-12-29 025606" src="https://github.com/user-attachments/assets/1f73fb14-0e28-4b3b-9d7d-401c05c1cf11" />
<img width="731" height="536" alt="Screenshot 2026-12-29 025625" src="https://github.com/user-attachments/assets/d395cf80-5e24-4a9e-a00c-74ff87af495a" />



Prerequisites
Node.js (v18+ recommended)

MongoDB running locally on 127.0.0.1:27017

1. Backend Setup (server/)
Bash
cd server
npm install
cp .env.example .env   # Ensure MONGO_URI and PORT=5000 are set
npm run dev
The API will run at http://localhost:5000 (health check: GET /api/health).

2. Frontend Setup (client/)
Bash
cd client
npm install
npm run dev
Open http://localhost:5173 in your browser.

3. Run Backend Unit Tests
Bash
node --test server/test/incidentApi.test.js
AI Development Experience (CodeZero)
I used the CodeZero VS Code extension in plan-approve-execute mode across key engineering milestones:

Backend API Planning & Missing Model Detection

How CodeZero helped: When asked to create the incident controller, routes, and error handler, CodeZero flagged that server/models/Incident.js did not exist yet, paused before editing, and proposed adding a minimal Mongoose model plus a focused node:test suite (server/test/incidentApi.test.js).

What I independently verified: Reviewed the plan to confirm /stats was registered before /:id, that Mongoose ValidationError and CastError map to HTTP 400, and ran node --test server/test/incidentApi.test.js.

Outcome: Generated the model, controller, routes, error middleware, and automated tests; all 4 tests passed.

Git Workspace Scope Check

How CodeZero helped: After plan approval, CodeZero stopped execution because it did not detect Frigga as its own checked-out Git repository.

What I independently verified: Initialized a standalone Git repository inside Frigga/ (git init), confirmed .gitignore excluded node_modules/ and .env, made an initial commit, and reloaded VS Code.

Outcome: Clean repository tracking enabled CodeZero to execute the approved plan safely.

Frontend-Backend Schema Alignment (assignee & rootCauseNotes)

How CodeZero helped: While planning the React UI (StatsBar, FilterBar, IncidentForm, IncidentList), CodeZero noticed the backend schema only stored title, service, status, and severity, and asked whether to extend the server model so assignee and rootCauseNotes would persist.

What I independently verified: Chose to extend the Mongoose schema, then tested creating, editing, and refreshing incidents in the browser and confirmed the saved fields in MongoDB Compass.

Outcome: Built the full responsive React dashboard with passing lint/build checks and persistent optional fields.

Known Limitations
Uses a local MongoDB instance rather than a cloud-hosted deployment.

No user authentication or role-based access control (RBAC) yet.
