# authentication
# Authentication & User Management API

A RESTful API for user authentication and user management. It supports user registration, email verification, login, and administrative user management.

## Base URL

http://localhost:3000/api

## Authentication Endpoints

### 1. Register User

Creates a new user account.

**Endpoint:**
POST /auth/register

**Headers:**
Content-Type: application/json

**Request Body:**

{
    "firstName": "John",
    "lastName": "Doe",
    "email": "johndoe@gmail.com",
    "password": "password"
}

### 2. Verify Email

Verifies a user's email address using a verification token.

**Endpoint:**
POST /auth/verify-email

**Headers:**
Content-Type: application/json

**Request Body:**

{
    "token": "YOUR_VERIFICATION_TOKEN"
}

### 3. Login User

Authenticates an existing user and returns an authentication token.

**Endpoint:**
POST /auth/login

**Headers:**
Content-Type: application/json

**Request Body:**

{
    "email": "johndoe@gmail.com",
    "password": "password"
}

## User Management Endpoints

### 4. Get All Users (Admin Role Only)

Retrieves a list of all registered users.

**Endpoint:**
GET /users

**Headers:**
Authorization: Bearer YOUR_ACCESS_TOKEN

### 5. Get User By ID (Admin Role Only)

Retrieves a specific user's information using their unique ID.

**Endpoint:**
GET /users/:id

**Headers:**
Authorization: Bearer YOUR_ACCESS_TOKEN

**Example Request:**
GET http://localhost:3000/api/users/USER_ID

---

## API Endpoints Summary

| HTTP Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/register` | Register a new user | Public |
| POST | `/auth/verify-email` | Verify user's email address | Public |
| POST | `/auth/login` | Authenticate a user | Public |
| GET | `/users` | Retrieve all registered users | Admin Only |
| GET | `/users/:id` | Retrieve a user by ID | Admin Only |

---

## Authentication

This API uses **Bearer Token Authentication**.

To access protected endpoints:

1. Log in using the login endpoint.
2. Copy the access token returned by the API.
3. Include the token in the `Authorization` header.

**Authorization Header Example:**

Authorization: Bearer YOUR_ACCESS_TOKEN

## Getting Started

### Prerequisites

- Node.js
- npm
- A configured database

### Installation

1. Clone the repository:

```bash
git clone https://github.com/EGHO-LUCKY/authentication-api.git
```

2. Navigate into the project directory:

```bash
   cd authentication-api
```

3. Install dependencies:
```bash
   npm install
```

4. Configure your environment variables in a `.env` based on `.env.example` file.

5. Start the development server:
```bash
   npm run dev
```

The API should now be accessible at:

http://localhost:3000/api
