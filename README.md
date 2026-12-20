# CareerTrack – Job Application Tracker

CareerTrack is a full-stack MERN application that helps job seekers organize, manage, and track their job applications in one place.
## Live Demo

- **Frontend:** https://career-track-theta-eight.vercel.app
- **Backend API:** https://careertrack-1bk2.onrender.com
- **GitHub Repository:** https://github.com/satya471/CareerTrack

## Application Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboarded.png)

### Add Application
![Add Application](screenshots/add%20application.png)

### My Applications
![My Applications](screenshots/my%20applications.png)

### Interview Status
![Interview Status](screenshots/Interview%20status.png)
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

## AI-Assisted Development

Code0 was used as an AI-assisted development tool while building and refining **CareerTrack**. Below is a summary of how suggestions were used, reviewed, and verified before committing code:

- **Express & Mongoose scaffolding (`server/`)**
  - **Task:** Drafted initial route handlers and schema structure for `Application.js`, `user.js`, `authRoutes.js`, and `applicationRoutes.js`.
  - **Review & testing:** Verified field validation, status enum values (`Applied`, `Interview`, `Assessment`, `Offer`, `Rejected`, `Saved`, `Withdrawn`), and ownership checks so users can only read or modify their own records.

- **Authentication & middleware (`authMiddleware.js`)**
  - **Task:** Suggested patterns for `bcrypt` password hashing and JWT `Authorization: Bearer` token verification.
  - **Review & testing:** Manually tested registration, login, missing/expired token rejection, and protected CRUD calls.

- **Frontend state & API integration (`client/src/`)**
  - **Task:** Helped structure React/Vite forms and CRUD request flows for managing job applications.
  - **Review & testing:** Checked loading/error states, token attachment, and end-to-end create, update, and delete behaviour against `http://localhost:5000`.

- **Documentation & edge-case checks**
  - **Task:** Assisted with drafting setup steps, `.env.example` notes, and manual API test checklists.
  - **Review & testing:** Confirmed commands from a clean setup and removed any unverified claims.

### 1. CodeZero VS Code Extension

The CodeZero extension was included in the VS Code development environment as an AI-assisted development tool.

Its intended role in the development workflow included:

- Exploring the project structure and understanding the organization of frontend and backend files.
- Reviewing source code to identify areas that could be improved.
- Supporting the understanding of React components, Express routes, and backend functionality.
- Helping evaluate implementation approaches for application features.
- Supporting code quality reviews and maintainability considerations.

### 2. ChatGPT

ChatGPT was used as an AI-assisted development and problem-solving tool throughout the CareerTrack development process.

Key areas where ChatGPT provided assistance included:

**Backend Development**
- Understanding and implementing JWT-based authentication.
- Developing protected API routes using authentication middleware.
- Implementing user-specific access control for job applications.
- Improving request validation and API error handling.

**Database Integration**
- Troubleshooting MongoDB Atlas connectivity issues.
- Understanding Mongoose schemas, models, and database relationships.
- Supporting the implementation of user-linked application records.

**Frontend and Backend Debugging**
- Identifying and resolving implementation issues.
- Understanding API request and response handling.
- Troubleshooting authentication and CRUD operation errors.
- Reviewing frontend and backend integration.

**Testing and Documentation**
- Preparing API testing scenarios for authentication and application management.
- Reviewing GET, POST, PUT, and DELETE operations.
- Organizing project documentation and preparing the README.
- Improving the clarity of technical explanations.

### 3. Development and Verification

AI-assisted outputs were treated as development support rather than automatically accepted solutions. Code changes were reviewed and understood before being incorporated into the project.

The application was manually tested to verify important functionality, including:

- User registration and login.
- JWT authentication and protected API access.
- Rejection of invalid or missing authentication tokens.
- Retrieving job applications belonging to the authenticated user.
- Creating, updating, and deleting job applications.
- MongoDB database connectivity and data persistence.

### 4. Responsible Use of AI Tools

AI tools were used to support development and problem-solving. The developer remained responsible for implementation decisions, reviewing generated suggestions, understanding the code, and verifying application behaviour.

The final application functionality and API responses were manually checked to ensure that the implemented features worked as expected.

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