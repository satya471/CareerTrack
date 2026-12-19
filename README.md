# CareerTrack – Job Application Tracker

CareerTrack is a full-stack MERN application that helps job seekers organize, manage, and track their job applications in one place.

## Features

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Create, view, update, and delete job applications.
- Track application statuses such as Applied, Interview, Assessment, Offer, Rejected, Saved, and Withdrawn.
- Store job details including company, role, location, job type, work mode, salary, and application dates.
- Add notes, tags, priorities, and follow-up details.
- User-specific application data protected by authentication middleware.
- MongoDB database integration.
- Input validation and API error handling.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- REST APIs
- JWT
- bcrypt

**Database**
- MongoDB
- Mongoose

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Code0

## Project Structure

```text
CareerTrack/
├── client/
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
├── server/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Application.js
│   │   └── user.js
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   └── authRoutes.js
│   ├── server.js
│   └── .env.example
├── package.json
└── README.md
```

## Prerequisites

- Node.js and npm
- MongoDB database
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CareerTrack
```

### 2. Install dependencies

Install root dependencies:

```bash
npm install
```

Install frontend dependencies:

```bash
cd client
npm install
```

Install backend dependencies:

```bash
cd ../server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Never commit your actual `.env` file or expose database credentials and secret keys.

### 4. Start the backend

From the `server` directory:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 5. Start the frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |

### Job Applications

All application endpoints require a valid JWT bearer token.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Get authenticated user's applications |
| POST | `/api/applications` | Create an application |
| GET | `/api/applications/:id` | Get an application by ID |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

**Authentication Header**

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Testing

The following API scenarios were manually tested during development:

- Successful user login.
- Invalid JWT token rejection.
- Unauthenticated application request rejection.
- Authenticated application retrieval.
- Creating a job application.
- Updating an existing application.
- Deleting an application.
- Confirming that a deleted application is no longer returned by the API.

## Security and Error Handling

- Passwords are hashed before storage using bcrypt.
- JWT authentication protects application routes.
- Application records are associated with individual users.
- Users can access and modify only their own application records.
- Invalid or expired tokens are rejected.
- Required input fields are validated.
- Environment variables are excluded from Git tracking.

## Code0 Usage

Code0 was used as an AI-assisted development tool during the assessment. Document genuine usage examples here, including the task, the suggestion received, and how the result was reviewed or tested.

## Future Improvements

- Add automated unit and integration tests.
- Improve dashboard analytics and visualizations.
- Add application reminders and notifications.
- Add advanced filtering and search.
- Improve responsive design and accessibility.

## Author

**Sri Satya Edala**

GitHub: https://github.com/satya471

---

CareerTrack – Organize your job search and track your career opportunities.