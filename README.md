TaskFlow — Stay Organized and Productive

TaskFlow is a simple and elegant task management web app that helps you stay organized and productive.
Create, track, and manage your daily tasks easily — built using React, TypeScript, and Supabase.

📌 Project Info

Live URL: https://personaltask-manager.vercel.app

Tech Stack:

Vite — Fast build tool for modern frontend development

React + TypeScript — Component-driven and type-safe UI

Tailwind CSS + shadcn/ui — Clean, modern styling and UI components

Supabase — Backend, authentication, and database

💻 Features

Create, edit, and delete tasks

Mark tasks as pending, in progress, or done

User authentication (sign up & login)

Private per-user data (Row Level Security enabled in Supabase)

Real-time updates and responsive UI

⚙️ Getting Started

Follow these steps to run the project locally 👇

# Step 1: Clone the repository
git clone https://github.com/ansh0965/Personaltask-manager-.git

# Step 2: Navigate into the project directory
cd Personaltask-manager-

# Step 3: Install dependencies
npm install

# Step 4: Start the development server
npm run dev


Your app will be live at:
👉 http://localhost:5173

🔧 Environment Setup

Before running the project, create a .env file in the root directory and add your Supabase credentials:

VITE_SUPABASE_URL=<your_supabase_project_url>
VITE_SUPABASE_ANON_KEY=<your_supabase_anon_key>

🗄️ Database Schema

The tasks table structure in Supabase:

Column Name	Type	Description
id	uuid	Primary key
user_id	uuid	References auth.users(id)
title	text	Task title
description	text	Task details
due_date	date	Task due date
status	text	Task status (pending, done, etc.)
created_at	timestamp	Auto-generated on task creation
🔐 Authentication

Authentication is handled using Supabase Auth.
New users can sign up and instantly log in (email confirmation disabled for development).

📦 Deployment

You can deploy this project easily using:

Vercel (recommended)

Netlify

Render

Any static hosting platform

Make sure to add the required Supabase environment variables on your hosting platform.

👨‍💻 Author

Anshuman Pandey
B.Tech CSE Student | AKGEC Ghaziabad
Passionate about full-stack development and building efficient digital solutions.

📧 Email: anshpandeyy9140@gmail.com

🤝 Contributing

Want to contribute?
Fork the repo, make your improvements, and submit a pull request!

📄 License

This project is open-source and available under the MIT License.