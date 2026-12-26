# One Stop – Personalized Career and Education Advisor

🌐 **Live Demo:** [One Stop – Personalized Career and Education Advisor](https://onestop-career-education.netlify.app/)

A MERN application that helps students maintain an education profile, explore career directions, discover colleges and follow structured learning paths.

## Features

- Student registration and login with hashed passwords and JWT authentication.
- Protected student workspace and profile management.
- Career suggestions scored against saved skills and interests.
- College discovery list with course and location filters and official website links.
- Education-stage and current-goal based recommendation routing (college, higher studies, career, or skills).
- Higher-study direction suggestions for postgraduate and specialist programmes.
- Structured learning roadmaps.
- Admin-only overview of account totals and recent registrations.
- Responsive React interface styled with Tailwind CSS.

## Technology

- Frontend: React, Vite, React Router, Tailwind CSS, Axios, Lucide React.
- Backend: Node.js, Express, Mongoose, MongoDB, bcryptjs, JSON Web Tokens.

## Requirements

- Node.js 20.19+ or 22.12+ recommended for the current Vite toolchain.
- MongoDB Atlas account or local MongoDB instance.

## Setup

### 1. Backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and set real values:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=use_a_long_random_secret_value
CLIENT_URL=http://localhost:5173
```

Start the API:

```bash
npm run dev
```

Health check: `http://localhost:5000/api/health`

### 2. Frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Copy `frontend/.env.example` to `frontend/.env` if you need a non-default API URL. Then run:

```bash
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Admin account setup

Public registration always creates a `student` account. To grant admin access, first register the intended account, then use MongoDB Atlas Data Explorer (or a trusted database client) to update only that account's `role` field from `student` to `admin`. Never expose an admin-registration endpoint publicly.

Example MongoDB update:

```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

Log out and log in again after changing the role so the refreshed profile contains the new role.

## API overview

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/users/register` | Public | Register student |
| POST | `/api/users/login` | Public | Login and receive JWT |
| GET | `/api/users/profile` | Signed in | Read own profile |
| PUT | `/api/users/profile` | Signed in | Update own profile |
| DELETE | `/api/users/profile` | Signed in | Delete own account |
| GET | `/api/advisor/careers` | Signed in | Career recommendations |
| GET | `/api/advisor/colleges` | Signed in | College suggestions; optional `course` and `location` query parameters |
| GET | `/api/advisor/higher-studies` | Signed in | Postgraduate and specialist study directions |
| GET | `/api/advisor/learning-paths` | Signed in | Learning roadmaps |
| GET | `/api/admin/overview` | Admin | Admin statistics and recent accounts |
| GET | `/api/admin/students` | Admin | Student list (maximum 200) |

## Recommendation limitations

Career, higher-study and learning-path relevance currently use simple keyword matching against the student's profile. College suggestions are a small starter catalogue. They are educational discovery aids, not validated aptitude assessments, college rankings, admission predictions or guarantees. Verify current admissions, eligibility, fees, accreditation and deadlines with official institutions.

## Before deployment

- Set strong production secrets and production MongoDB credentials in the hosting provider's environment settings.
- Set `CLIENT_URL` to the deployed frontend origin.
- Set `VITE_API_URL` to the deployed backend API URL before building the frontend.
- Configure HTTPS, restrictive CORS, database network access and backups.
- Consider rate limiting, email verification, password reset, automated tests, audit logging and a larger verified college catalogue before public launch.
- Do not commit `.env` files or share secrets in source control.


## Personalized recommendation tracks

Students can choose an education stage (school, undergraduate, or graduate) and a current goal (continue education, higher studies, find a job, or improve skills) in their profile. An explicit goal takes priority over the education stage. When no goal is selected, school/undergraduate students default to college discovery and graduates default to higher-study options. Job recommendations are career-role and job-readiness suggestions; this starter project does not provide live job vacancies.
