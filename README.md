# Food Ordering App

Role-based food ordering application built with NestJS, GraphQL, Prisma, Next.js, and Apollo Client.

## Features
- **Roles**: Admin, Manager, Member.
- **Relational Access**: Users are restricted to their country (India, America).
- **Backend**: NestJS + GraphQL + Prisma (SQLite).
- **Frontend**: Next.js + Apollo Client + Tailwind CSS.

## Prerequisites
- Node.js (v18+)
- npm

## Setup & Run

### 1. Backend Setup
1. Open a terminal in the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Setup Database (Migration & Seed):
   ```bash
   npx prisma migrate dev --name init
   npx ts-node prisma/seed.ts
   ```
4. Start the server:
   ```bash
   npm run start:dev
   ```
   Server will run at `http://localhost:4000/graphql`.

### 2. Frontend Setup
1. Open a new terminal in the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm run dev
   ```
   Frontend will run at `http://localhost:3000`.

## Login Credentials (Demo)

| Role | Email | Password | Country |
|------|-------|----------|---------|
| Admin | `admin@example.com` | `password` | INDIA |
| Manager | `manager@example.com` | `password` | INDIA |
| Member | `user@india.com` | `password` | INDIA |
| Member | `user@usa.com` | `password` | AMERICA |

## Usage
1. Login with a user credential.
2. View restaurants available in your country.
3. Logout and switch users to see different content.
