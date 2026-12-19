# Staffly — Employee Registration, Authentication & Profile Management

A full-stack employee registration, JWT authentication, and profile management application built with **React (Vite)**, **Node.js + Express.js (strict MVC)**, **PostgreSQL**, and **Sequelize ORM**.

---

## Tech Stack

- **Frontend:** React 18 (Vite), React Router v6, Axios, CSS3
- **Backend:** Node.js, Express.js (MVC), express-validator, Helmet, CORS, express-rate-limit
- **Database & ORM:** PostgreSQL, Sequelize (`pg`, `pg-hstore`)
- **Authentication & Security:** JWT (`jsonwebtoken`), bcrypt password hashing (12 salt rounds)

---

## Project Structure

```text
Staffly/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── employeeController.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   ├── errorHandler.js
│   │   │   └── validators.js
│   │   ├── models/
│   │   │   └── Employee.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── employeeRoutes.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── schema.sql
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FormInput.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProfileCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── NotFound.jsx
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── validation.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── postman_collection.json
└── README.md
```

---

## Setup Instructions

### 1. Create the PostgreSQL Database

Ensure PostgreSQL is running locally on port `5432`, then create the `employee_db` database:

```bash
psql -U postgres -c "CREATE DATABASE employee_db;"
```

*(Tables are created automatically via `sequelize.sync()` when the backend starts. See `backend/schema.sql` for the equivalent DDL documentation.)*

### 2. Configure Backend Environment Variables

Copy `backend/.env.example` to `backend/.env` and update values as needed:

```env
PGHOST=localhost
PGPORT=5432
PGUSER=postgres
PGDATABASE=employee_db
PGPASSWORD=jaron94
JWT_SECRET=your_long_random_secret_string
JWT_EXPIRES_IN=1d
PORT=5000
CLIENT_URL=http://localhost:5173
```

### 3. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 4. Run the Application

Open two terminals:

```bash
# Terminal 1 — Backend (http://localhost:5000)
cd backend
npm run dev
```

```bash
# Terminal 2 — Frontend (http://localhost:5173)
cd frontend
npm run dev
```

For production builds:
- Backend: `cd backend && npm start`
- Frontend: `cd frontend && npm run build`

---

## REST API Endpoints

| Method | Endpoint | Auth Required | Description |
| ------ | -------- | ------------- | ----------- |
| `GET` | `/api/health` | No | API health check |
| `POST` | `/api/auth/register` | No | Register a new employee |
| `POST` | `/api/auth/login` | No | Authenticate employee and issue JWT |
| `POST` | `/api/auth/logout` | No | Stateless logout acknowledgement |
| `GET` | `/api/employees/me` | Yes (`Bearer <token>`) | Fetch logged-in employee profile |

---

## Sample Requests & Responses

### 1. Register Employee — `POST /api/auth/register`

**Request:**

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Aarav",
    "lastName": "Sharma",
    "age": 28,
    "gender": "Male",
    "phoneNumber": "+919876543210",
    "email": "aarav.sharma@example.com",
    "password": "Password@123"
  }'
```

**Success Response (`201 Created`):**

```json
{
  "success": true,
  "message": "Employee registered successfully. Please log in."
}
```

**Validation Error (`400 Bad Request`):**

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "age",
      "message": "Age must be between 18 and 65"
    }
  ]
}
```

**Duplicate Email (`409 Conflict`):**

```json
{
  "success": false,
  "message": "Email already registered",
  "errors": [
    {
      "field": "email",
      "message": "Email already registered"
    }
  ]
}
```

---

### 2. Login — `POST /api/auth/login`

**Request:**

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "aarav.sharma@example.com",
    "password": "Password@123"
  }'
```

**Success Response (`200 OK`):**

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "<jwt_token>",
    "employee": {
      "id": "b6b8d21a-6c7b-4f7c-8b6e-2f4b1a3d9c01",
      "firstName": "Aarav",
      "lastName": "Sharma",
      "age": 28,
      "gender": "Male",
      "phoneNumber": "+919876543210",
      "email": "aarav.sharma@example.com"
    }
  }
}
```

**Invalid Credentials (`401 Unauthorized`):**

```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### 3. Get Current Employee Profile — `GET /api/employees/me`

**Request:**

```bash
curl -X GET http://localhost:5000/api/employees/me \
  -H "Authorization: Bearer <jwt_token>"
```

**Success Response (`200 OK`):**

```json
{
  "success": true,
  "message": "Employee profile fetched successfully",
  "data": {
    "id": "b6b8d21a-6c7b-4f7c-8b6e-2f4b1a3d9c01",
    "firstName": "Aarav",
    "lastName": "Sharma",
    "age": 28,
    "gender": "Male",
    "phoneNumber": "+919876543210",
    "email": "aarav.sharma@example.com"
  }
}
```

**Missing / Invalid / Expired Token (`401 Unauthorized`):**

```json
{
  "success": false,
  "message": "Invalid or expired token."
}
```

---

### 4. Logout — `POST /api/auth/logout`

**Request:**

```bash
curl -X POST http://localhost:5000/api/auth/logout
```

**Success Response (`200 OK`):**

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## Postman Collection

Import [`postman_collection.json`](./postman_collection.json) into Postman to test all endpoints. The Login request automatically stores the returned JWT in the `token` collection variable for subsequent `GET /api/employees/me` requests.
