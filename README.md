# ITSM Service Portal (ServiceNow-Inspired Web Application)

An Enterprise Service Desk & IT Service Management Web Application built with React, Vite, and Tailwind CSS. Modeled after the ServiceNow ticketing system interface.

## Features

1. **Page 1: Auth & Account Registration**
   - Dual-role login support for **User** and **Employee**.
   - Registration screen for creating new accounts with custom roles, department, and location.
   - Quick one-click demo logins.

2. **Page 2: 4-Module Hub**
   - **Incident Management** (`INC` - System outages, hardware & software failures)
   - **Service Request Management** (`REQ` - License approvals, tool access, new equipment)
   - **Change Management** (`CHG` - Database updates, infrastructure maintenance)
   - **Problem Management** (`PRB` - Root cause investigations, recurring issue tracking)

3. **ServiceNow-Style Ticket Interface**
   - Matches the classic ServiceNow UI (Number, Caller, Location, Category, Subcategory, Configuration Item, Impact, Urgency, Priority, State, Assignment Group, Assigned To).
   - Customer-visible comments and internal staff work notes (yellow highlight).
   - Live activity stream audit log with timestamps and diff tracking.

## Quick Start / How to Run

### Step 1: Open Terminal in Project Directory
```bash
cd C:\Users\WIN11\.gemini\antigravity\scratch\itsm_portal
```

### Step 2: Install Dependencies (if not already installed)
```bash
npm install
```

### Step 3: Launch Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

## Default Demo Credentials

- **Employee / Admin**:
  - Email: `employee@enterprise.com`
  - Password: `password123`
- **Standard User**:
  - Email: `user@enterprise.com`
  - Password: `password123`
