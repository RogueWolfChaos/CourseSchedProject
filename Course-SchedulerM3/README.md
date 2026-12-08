# Aurora CS Course Scheduler - Milestone 3

## 1. Install Dependencies

Run `npm install` in each of the following folders:

- Course-SchedulerM3
- server
- auth-server

## 2. Environment Setup

Configure the backend .env files using the provided .env.example files
and database credentials. Both servers must use the same
ACCESS_TOKEN_SECRET.

Frontend .env:

VITE_API_BASE_URL=http://localhost:3002
VITE_AUTH_URL=http://localhost:3001

## 3. Database Setup

Add the password_hash column to the users table if needed:

```sql
ALTER TABLE users ADD COLUMN password_hash VARCHAR(60) NOT NULL AFTER username;
```

Run `npm run seed` in the auth-server folder to create test accounts.
Only run this when initializing the database, as it replaces existing users.

## 4. Start the Application

Run `npm run dev` in three separate terminals:

- auth-server
- server
- Course-SchedulerM3

Open http://localhost:5173 in your browser.

## Using the Application

- Register, log in, and log out.
- Complete courses and unlock prerequisites.
- Save individual course progress.
- Filter courses and track completion progress.

## Test Accounts

student1, student2, student3

Password: password123

## API Testing

Use server/requests.http to test API endpoints and authentication.
Run the login request before testing protected routes.

## Contributors

Lucas Allway

Maura Sikorski