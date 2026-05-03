# Task Manager (Full Stack)

A full-stack Task Manager application built using **Next.js (App Router)**, **Redux Toolkit**, and **MongoDB**.

---

## Features

* User Authentication (Login / Signup)
* Create Task
* View All Tasks
* Mark Task as Completed / Pending
* Delete Task
* Redux State Management
* REST API (Next.js API Routes)

---

## Tech Stack

* Frontend: Next.js (TypeScript, Tailwind CSS)
* Backend: Next.js API Routes
* Database: MongoDB (Mongoose)
* State Management: Redux Toolkit

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/task-manager.git
cd task-manager
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

Create a `.env.local` file:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Run the project

```bash
npm run dev
```

👉 App will run at:

```
http://localhost:3000
```

---

## API Endpoints

### Auth

* **POST /api/auth/signup**
* **POST /api/auth/login**

---

### Tasks

* **POST /api/tasks/create** → Create task
* **GET /api/tasks/get-all** → Get all tasks
* **PATCH /api/tasks/update-status/:id** → Toggle status
* **DELETE /api/tasks/delete/:id** → Delete task

---

## Sample Request (Create Task)

```json
{
  "title": "Frontend UI Improvement",
  "description": "Improve UI design"
}
```

---

##  Folder Structure

```
/app
  /api
  /tasks
/components
/hooks
/store
/types
/utils
```

---

## Author

Shubhanshu Tiwari
