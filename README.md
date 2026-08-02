# OffBoard Pro

An Enterprise Microsoft 365 Offboarding Portal built using Next.js, FastAPI, Microsoft Entra ID, and Microsoft Graph API.

## Overview

OffBoard Pro automates Microsoft 365 employee offboarding by allowing IT administrators to search users, review account information, and execute offboarding actions from a single web application.

## Features

### Authentication

- Microsoft Entra ID
- Microsoft Graph Application Authentication

### Employee Lookup

- Search employee by email
- View profile information
- View manager
- View groups
- View licenses
- View registered devices

### Offboarding

- Disable Account
- Revoke Sign-in Sessions
- One-click Offboarding Workflow

### Dashboard

- Enterprise Next.js interface
- FastAPI REST API
- Microsoft Graph integration

---

## Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- Axios

### Backend

- FastAPI
- Python
- Microsoft Graph API
- MSAL

### Cloud

- Microsoft Entra ID
- Microsoft Graph
- Azure App Registration

---

## Project Structure

backend/
app/
api/
services/
graph/
models/

frontend/
app/
components/
lib/

---

## Screenshots

(Add screenshots here)

- Dashboard
- Employee Lookup
- Employee Information
- Offboarding Actions

---

## Installation

### Backend

```bash
cd backend

python -m venv .venv

pip install -r requirements.txt

uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Environment Variables

Backend

```env
AZURE_AD_CLIENT_ID=

AZURE_AD_CLIENT_SECRET=

AZURE_AD_TENANT_ID=

GRAPH_SCOPE=https://graph.microsoft.com/.default
```

Frontend

```env
NEXT_PUBLIC_CLIENT_ID=

NEXT_PUBLIC_TENANT_ID=

NEXT_PUBLIC_REDIRECT_URI=
```

---

## Completed Features

- Employee Lookup
- Microsoft Graph Integration
- Disable Account
- Revoke Sign-in Sessions
- Execute Offboarding
- Enterprise Dashboard

---

## Planned Features

- Remove Groups
- Remove Licenses
- Reset Password
- Convert Mailbox to Shared
- Hide from GAL
- Audit Logs
- PDF Offboarding Report
- Dashboard Analytics
- Approval Workflow

---

## Author

Arun Kumar
