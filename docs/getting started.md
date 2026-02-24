Getting Started Guide - BankNexus
Follow these steps to set up and run the BankNexus project on your local machine.

Prerequisites
Ensure you have the following installed:

Node.js (v18 or higher)
PostgreSQL (Running locally or a hosted instance)
npm (Comes with Node.js)
1. Database Setup
You need a PostgreSQL database to run this project. You have two main options:

Option A: Cloud Database (Fastest - Zero Install)
Sign up for a free account at Neon.tech or Supabase.com.
Create a new project.
Find your Connection String (it will look like postgresql://user:pass@ep-cool-name.us-east-2.aws.neon.tech/neondb?sslmode=require).
Copy this string for the next step.
Option B: Local PostgreSQL
Download and install PostgreSQL.
During installation, set a password for the postgres user.
Open pgAdmin or a terminal and create a database named banknexus.
Your URL will be: postgresql://postgres:YOUR_PASSWORD@localhost:5432/banknexus
2. Backend Configuration
Navigate to the backend directory:

bash
cd backend
Configure Environment Variables: Create a .env file in the backend/ directory and paste your database URL:

env
PORT=3000
DATABASE_URL=your_connection_string_here
Initialize Database:

bash
npm run db:generate
npm run db:migrate
Start Development Server:

bash
npm run dev
The backend will be running at http://localhost:3000.

2. Frontend Setup
In a new terminal, navigate to the frontend directory:

bash
cd frontend
Install dependencies:

bash
npm install
Start Development Server:

bash
npm run dev
The frontend will be running at http://localhost:5173 (or the port shown in your terminal).

3. Testing the Multi-Tenancy
To see the branded experience in action:

Add a dummy organization to your database (you can use npm run db:studio to do this easily via a GUI).
For example, add an org with slug: bank-alpha.
Open your browser and go to: http://localhost:5173/bank-alpha/signup.
The page will dynamically load the branding for "Bank Alpha".

Troubleshooting
Database Connection: Ensure PostgreSQL is running and the DATABASE_URL is correct.
Port Conflicts: If port 3000 or 5173 is in use, you can change them in .env (backend) or vite.config.ts (frontend).


A DATABASE_URL is a connection string that tells the backend how to find and talk to your database. Since you're starting from scratch, you need to create a database first.

I recommend Option A for the fastest setup:

Option A: Cloud Database (Fastest)
Go to Neon.tech and create a free account.
Create a new project.
Copy the Connection String they give you.
Paste it into your .env file like this: DATABASE_URL=postgresql://user:pass@ep-cool-name.us-east-2.aws.neon.tech/neondb?sslmode=require