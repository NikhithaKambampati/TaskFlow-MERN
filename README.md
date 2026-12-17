# TaskFlow – Smart Task Management System

A full-stack MERN application for creating, organizing, searching, and tracking personal tasks.

## Problem statement
Students and individuals often manage deadlines and daily work across multiple places. TaskFlow provides a single dashboard to record tasks, set priorities and due dates, update progress, and filter work by status.

## Features
- Create, read, update, and delete tasks (CRUD).
- Task title, description, priority, status, and due date.
- Search by title/description.
- Filter by status and priority.
- Dashboard statistics for total, pending, in-progress, and completed tasks.
- Responsive React interface.
- Express REST API with validation and consistent error responses.
- MongoDB persistence through Mongoose.
- Automated tests for task validation rules.

## Technology
- MongoDB + Mongoose
- Node.js + Express
- React + Vite
- JavaScript, CSS
- Node.js built-in test runner

## Architecture

```text
TaskFlow-MERN/
│
├── backend/
│   ├── src/
│   │   ├── config/          MongoDB connection
│   │   ├── controllers/     Request handlers
│   │   ├── middleware/      Error handling and not-found handling
│   │   ├── models/          Mongoose Task model
│   │   ├── routes/          REST API endpoints
│   │   ├── utils/           Validation helpers
│   │   └── server.js        Backend entry point
│   │
│   ├── tests/               Backend tests
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/      React UI components
│   │   ├── services/        API communication
│   │   ├── App.jsx          Main application component
│   │   ├── main.jsx         React entry point
│   │   └── styles.css       Application styling
│   │
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── Screenshots/
│   ├── create-task.png
│   ├── dashboard.png
│   ├── edit-task.png
│   ├── mongodb-data.png
│   └── search-filter.png
│
├── .gitignore
└── README.md
```

React communicates with the Express API over HTTP. The backend handles requests, validates task data and interacts with MongoDB using Mongoose. The frontend displays the task information and provides the user interface for managing tasks.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Setup and run

### 1. Extract and open
Extract the ZIP. Open the `TaskFlow-MERN` folder in VS Code.

### 2. Configure the backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set `MONGO_URI`.

Example local URI:
```env
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
PORT=5000
CLIENT_URL=http://localhost:5173
```
Make sure MongoDB is running before starting the backend.

Start the API:
```bash
npm run dev
```
The API runs at `http://localhost:5000`. Health check: `http://localhost:5000/api/health`.

### 3. Configure the frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Copy `.env.example` to `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Start React:
```bash
npm run dev
```
Open the local URL printed by Vite (normally `http://localhost:5173`).

## API endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | API health check |
| GET | `/tasks` | List tasks; supports `search`, `status`, `priority` query parameters |
| GET | `/tasks/:id` | Get one task |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

Example create request:
```json
{
  "title": "Prepare internship assessment",
  "description": "Complete the application and test the main workflows.",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-20"
}
```

Valid priorities: `Low`, `Medium`, `High`.
Valid statuses: `Pending`, `In Progress`, `Completed`.

## Testing
From the `backend` directory:
```bash
npm test
```
The included tests cover required title validation, allowed priority/status values, and invalid input handling. Also manually test the complete CRUD workflow in the browser:
1. Add a task.
2. Search for it and filter by priority/status.
3. Edit its title/status.
4. Mark it completed.
5. Delete it and confirm it disappears.

## Error handling
- Invalid request data returns HTTP 400 with a useful message.
- Invalid task IDs return HTTP 400.
- Missing task records return HTTP 404.
- Unknown routes return HTTP 404.
- Unexpected server errors return HTTP 500 without exposing stack traces to clients.

## Code0 AI development experience – complete this honestly
The assessment specifically requires use of the Code0 VS Code extension. Install it from:
https://marketplace.visualstudio.com/items?itemName=frigga.code0

**Important:** This project package does not claim that Code0 was used. After opening the project in VS Code, use Code0 for at least 3–5 real activities, independently verify the suggestions, and replace the placeholders below with what you actually did.

| # | Development activity | What Code0 suggested/helped with | What I independently checked | Outcome |
|---|---|---|---|---|
| 1 | Understand the Express API and project structure | [Fill after using Code0] | [Read routes/controllers and traced a request] | [Actual outcome] |
| 2 | Review task validation and error handling | [Fill after using Code0] | [Tested valid and invalid payloads] | [Actual outcome] |
| 3 | Improve a React component or form | [Fill after using Code0] | [Ran the app and tested form behavior] | [Actual outcome] |
| 4 | Debug an API/database issue | [Fill after using Code0] | [Checked terminal output and MongoDB records] | [Actual outcome] |
| 5 | Review/refactor code or add a test | [Fill after using Code0] | [Ran `npm test` and reviewed the diff] | [Actual outcome] |

Do not submit the placeholder text. Keep only activities you actually performed and can explain.

## Screenshots

### 1. TaskFlow Dashboard
![TaskFlow Dashboard](Screenshots/dashboard.png)

### 2. Create Task
![Create Task](Screenshots/create-task.png)

### 3. Edit Task
![Edit Task](Screenshots/edit-task.png)

### 4. Search and Filter Tasks
![Search and Filter Tasks](Screenshots/search-filter.png)

### 5. MongoDB Database
![MongoDB Data](Screenshots/mongodb-data.png)


A short screen recording can be uploaded as an unlisted video and linked here.

## Known limitations
- This assessment version is a single-user task manager; authentication and multi-user permissions are not included.
- MongoDB must be available for persistent storage.
- No cloud deployment is configured; run locally using the instructions above.

## GitHub submission checklist
- [ ] Install and run backend and frontend successfully.
- [ ] Confirm MongoDB connection.
- [ ] Run `npm test`.
- [ ] Test create, edit, search, filter, complete, and delete workflows.
- [ ] Use Code0 and replace the documentation placeholders with real observations.
- [ ] Add screenshots and (optionally) a demo link.
- [ ] Remove secrets from `.env`; commit only `.env.example`.
- [ ] Create a **public** GitHub repository and push this project.
