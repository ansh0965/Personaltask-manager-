

#  TaskFlow — Stay Organized and Productive

TaskFlow is a simple and elegant **task management web app** that helps you stay organized and productive.
Create, track, and manage your daily tasks easily — built using **React**, **TypeScript**, and **Supabase**.

---

##  Project Info

**Live URL:** [https://your-deployment-url.com](https://your-deployment-url.com)
**Tech Stack:**

*  **Vite** — Fast build tool for modern frontend development
*  **React + TypeScript** — Component-driven and type-safe UI
*  **Tailwind CSS + shadcn/ui** — Clean, modern styling and UI components
*  **Supabase** — Backend, authentication, and database

---

## 💻 Features

 Create, edit, and delete tasks
 Mark tasks as *pending*, *in progress*, or *done*
 User authentication (sign up & login)
Each user’s data is private (Row Level Security enabled in Supabase)
 Real-time updates and responsive UI

---

## ⚙️ Getting Started

Follow these steps to run the project locally 👇

```bash
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate into the project directory
cd <YOUR_PROJECT_NAME>

# Step 3: Install dependencies
npm install

# Step 4: Start the development server
npm run dev
```

Your app will be live at [http://localhost:5173](http://localhost:5173).

---

##  Environment Setup

Before running the project, create a `.env` file in the root directory and add your **Supabase credentials**:

```bash
VITE_SUPABASE_URL=<your_supabase_project_url>
VITE_SUPABASE_ANON_KEY=<your_supabase_anon_key>
```

---

## 🗄️ Database Schema

Here’s the structure of the `tasks` table used in Supabase:

| Column Name | Type      | Description                           |
| ----------- | --------- | ------------------------------------- |
| id          | uuid      | Primary key                           |
| user_id     | uuid      | References `auth.users(id)`           |
| title       | text      | Task title                            |
| description | text      | Task details                          |
| due_date    | date      | Task due date                         |
| status      | text      | Task status (`pending`, `done`, etc.) |
| created_at  | timestamp | Auto-generated on task creation       |

---

##  Authentication

User authentication is handled via **Supabase Auth**.
New users can sign up and immediately log in (email confirmation disabled for dev).

---

## 📦 Deployment

You can deploy this project easily using:

* **Vercel**
* **Netlify**
* **Render**
* or any hosting platform that supports static sites.

Make sure to add your Supabase environment variables to the host before deploying.

---

##  Author

**Anshuman Pandey**
B.Tech CSE Student | AKGEC Ghaziabad
Passionate about full-stack development and building efficient digital solutions.

Email: [pandeyanshu9616680965@gmail.com](mailto:pandeyanshu9616680965@gmail.com)

---

##  Contributing

Want to contribute?
Feel free to fork this repo, make your improvements, and submit a pull request!

---

##  License

This project is open-source and available under the **MIT License**.

---

