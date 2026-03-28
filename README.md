# 📋 Task Manager API

A scalable REST API with JWT Authentication and Role-Based Access Control, built with Node.js, Express, and PostgreSQL. Includes a Vanilla JS frontend for interacting with the APIs.

---

## 🚀 Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **Authentication:** JWT + bcryptjs
- **Validation:** express-validator
- **API Docs:** Swagger UI
- **Frontend:** Vanilla JS, HTML5, CSS3

---

## ✅ Features

- User registration & login with password hashing
- JWT authentication with secure token handling
- Role-based access control (User vs Admin)
- Full CRUD for Tasks entity
- Input validation & sanitization on all routes
- API versioning (`/api/v1/`)
- Global error handling & proper HTTP status codes
- Interactive Swagger API documentation
- Responsive frontend UI

---

## 📁 Project Structure

```
task-manager-api/
├── public/
│   ├── index.html
│   ├── dashboard.html
│   └── style.css
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── task.controller.js
│   ├── middleware/
│   │   └── auth.middleware.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── task.routes.js
│   ├── validators/
│   │   ├── auth.validator.js
│   │   └── task.validator.js
│   ├── app.js
│   └── server.js
├── swagger.yaml
├── .env
├── .gitignore
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/your-username/task-manager-api.git
cd task-manager-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=taskmanager
DB_USER=postgres
DB_PASSWORD=your_password_here
JWT_SECRET=mysupersecretjwtkey123456789
JWT_EXPIRES_IN=7d
```

### 4. Setup PostgreSQL database

```sql
CREATE DATABASE taskmanager;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(10) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
    priority VARCHAR(10) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### 5. Run the server

```bash
npm start
```

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint                | Description       | Auth |
| ------ | ----------------------- | ----------------- | ---- |
| POST   | `/api/v1/auth/register` | Register new user | ❌   |
| POST   | `/api/v1/auth/login`    | Login & get token | ❌   |

### Tasks

| Method | Endpoint            | Description    | Auth |
| ------ | ------------------- | -------------- | ---- |
| GET    | `/api/v1/tasks`     | Get all tasks  | ✅   |
| POST   | `/api/v1/tasks`     | Create task    | ✅   |
| GET    | `/api/v1/tasks/:id` | Get task by ID | ✅   |
| PUT    | `/api/v1/tasks/:id` | Update task    | ✅   |
| DELETE | `/api/v1/tasks/:id` | Delete task    | ✅   |

---

## 🔐 Role-Based Access

| Action               | User | Admin |
| -------------------- | ---- | ----- |
| Register/Login       | ✅   | ✅    |
| Create task          | ✅   | ✅    |
| View own tasks       | ✅   | ✅    |
| View all tasks       | ❌   | ✅    |
| Edit own tasks       | ✅   | ✅    |
| Delete own tasks     | ✅   | ✅    |
| Edit/Delete any task | ❌   | ✅    |

---

## 📖 API Documentation

Swagger UI available at:

```
http://localhost:5000/api-docs
```

---

## Author

**Shreya**
