# Multi-Tenant Sales Dashboard (Frontend Assignment)

## 📌 Overview

This project is a **frontend-only multi-tenant sales dashboard** built using **React**.  
It simulates a SaaS application used by multiple organizations (tenants), where each tenant has users with specific roles and isolated data.

The focus of this assignment is **application structure, modularity, multi-tenancy handling, and role-based access**, rather than feature completeness or backend integration.

---

## 🎯 Assignment Objectives Covered

- Multi-tenant architecture (Organization A & Organization B)
- Role-based access control (Admin & Agent)
- Reusable and scalable frontend modules
- Clear separation of concerns
- Tenant-specific data handling
- UI states (loading, empty states)
- Frontend optimization awareness

---

## 🏢 Multi-Tenancy Approach

- Each user belongs to **one tenant at a time**
- Supported tenants:
  - Organization A
  - Organization B
- Tenant selection is managed using **React Context API**
- Switching tenants dynamically updates:
  - Leads data
  - Call logs data
- Core modules remain **reusable**, only the data source changes per tenant

---

## 👥 Role-Based Access Control (RBAC)

### Roles

| Role  | Permissions |
|------|------------|
| Admin | Full access, including editing lead status and accessing settings |
| Agent | View-only access to leads and call logs |

### Implementation
- User role is stored in `AuthContext`
- UI elements and actions are conditionally rendered based on role
- This is a **frontend-level RBAC**, assuming backend enforcement in real-world scenarios

---

## 📦 Core Functional Modules

### 1️⃣ Leads Module
- Displays lead name, phone number, and status
- Filter leads by status
- Data is tenant-specific
- Admin users can update lead status

### 2️⃣ Call Logs Module
- Displays lead name, date/time, duration, and call outcome
- Data is tenant-specific
- View-only for Agents

---

## 🧱 Project Structure


src/
├── components/        # Reusable UI components (Header, Sidebar, Loader)
├── modules/           # Business modules (Leads, Call Logs)
├── contexts/          # Global state (AuthContext, TenantContext)
├── services/          # Mock authentication and data services
├── styles/            # Shared styling
├── App.js
└── index.js

🛠️ Tech Stack

React
JavaScript (ES6+)
React Context API
CSS

## ⚙️ Installation & Setup

### 1 Clone the repository

git clone https://github.com/Ashad-git/Multi-Tenant.git

### 2 Run the commands
npm install
npm start
