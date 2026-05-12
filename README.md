# Employee Leave and Payroll Management System

This is a full-stack web application built using Node.js (Express), React, Tailwind CSS, and MySQL.

## Features

- **Role-Based Access Control:** Configurable dashboards and API endpoints for Admin, HR, Manager, and Employee.
- **Employee Management:** Create, view, and assign employees.
- **Leave Management:** Employees can apply; Managers/Admin can approve/reject.
- **Payroll & Payslip:** HR can process payroll; Employees can view their processed payslips.

## Project Structure

- `/backend` - Node.js Express application supplying RESTful APIs.
- `/frontend` - React single-page application built with Vite and Tailwind.

## Setup Instructions

### 1. Database Setup

Ensure your MySQL server is running. The backend is configured to look for a database named `se_project` with username `root` and NO password. You must either update these credentials in `backend/config/db.js` or deploy your schemas to match.

### 2. Backend Setup

Open a new terminal session and run:

```bash
cd backend
npm install
npm run dev
```

The backend server will run on `http://localhost:3000`.

### 3. Frontend Setup

Open another terminal session and run:

```bash
cd frontend
npm install
npm run dev
```

The frontend application will start (usually on `http://localhost:5173`).

### 4. Default Login / Creating First User

Because the database already exists according to your requirements, you can log in using your existing plain-text credentials (assuming `password` is mapped similarly).

If you need to seed a first user, you can manually insert into the MySQL `User_Account` table:
```sql
INSERT INTO User_Account (username, password, role, employee_id) VALUES ('admin', 'admin', 'Admin', 1);
```

## Available Users & Roles

- **Admin**: Has all privileges, plus user account creation/role assignment.
- **HR**: Process payroll and view all employees.
- **Manager**: Manage/approve leaves.
- **Employee**: Apply for leave, view personal payslips.
