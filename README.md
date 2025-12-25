# 📝 To-Do App Backend (CRUD API)

A simple yet professional **RESTful Backend API** for managing a To-Do list.  
This project is built with **Node.js, Express, and MongoDB** and demonstrates a clean implementation of full **CRUD operations**.

---

## 🎯 Project Objective

The goal of this project is to build a backend system that can manage the **entire lifecycle of a task**, including:

- Creating a task
- Viewing all tasks
- Viewing a single task
- Updating task details
- Changing task status
- Deleting a task

This project is designed to follow **real-world backend standards** and clean architecture principles.

---

## 🛠 Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**
- **Joi** (Request Validation)
- **dotenv** (Environment Variables)

---

## 📁 Project Structure
```
ArminsToDoApp/
│
|
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── task.controller.js
│   ├── models/
│   │   └── task.model.js
│   ├── routes/
│   │   └── task.routes.js
│   ├── services/
│   │   └── task.service.js
│   ├── middlewares/
│   │   ├── error.middleware.js
│   │   └── validate.middleware.js
│   ├── validators/
│   │   └── task.validator.js
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json
└── README.md
```
---

## 📦 Task Model

Each task contains the following fields:

| Field | Type | Description |
|------|------|------------|
| title | String | Task title (required) |
| description | String | Optional description |
| status | String | `pending` or `done` |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last update timestamp |

---

## 🔗 API Endpoints

### ➕ Create Task
**POST** `/api/tasks`

```json
{
  "title": "Learn Node.js",
  "description": "Build a REST API"
}
```

---

### 📄 Get All Tasks

**GET** `/api/tasks`

---

### 🔍 Get Task by ID

**GET** `/api/tasks/:id`

---

### ✏️ Update Task

**PUT** `/api/tasks/:id`

```json
{
  "title": "Learn Backend",
  "description": "Node.js + MongoDB"
}
```

---

### 🔄 Change Task Status

**PATCH** `/api/tasks/:id/status`

```json
{
  "status": "done"
}
```

---

### ❌ Delete Task

**DELETE** `/api/tasks/:id`

---

## ⚠️ Error Handling

* Invalid input → `400 Bad Request`
* Task not found → `404 Not Found`
* Server error → `500 Internal Server Error`

All errors are handled globally using a centralized middleware.

---

## ▶️ Getting Started

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/todo-app
```

---

### 3️⃣ Run the Project

```bash
node server
```

The server will start on:

```
http://localhost:3000
```

---

## 🧪 API Testing

You can test the API using:

* Postman
* Insomnia

---

## 🚀 Possible Improvements

* User Authentication (JWT)
* Pagination & Filtering
* Swagger API Documentation
* Unit & Integration Tests
* Frontend Integration

---

## 👨‍💻 Conclusion

This project is a clean and scalable example of a **CRUD Backend Application** built with modern JavaScript tools.
It is suitable for **learning purposes, university projects, and technical interviews**.

