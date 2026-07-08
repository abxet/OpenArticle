<div align="center">

# 📰 OpenArticle

### AI-Powered Article Publishing Platform

A modern full-stack article publishing platform built with the **MERN Stack**, **TypeScript**, and **AI**, featuring role-based access control, article review workflow, and AI-assisted writing tools.

---

### 🚀 Live Demo

🌐 **Frontend:** https://your-vercel-app.vercel.app

🔗 **Backend API:** https://your-render-app.onrender.com

---

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![NodeJS](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=jsonwebtokens)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwindcss)

</div>

---

# 📖 Overview

OpenArticle is a full-stack article publishing platform designed to simplify content creation, review, and publication through a structured workflow.

The application supports multiple user roles including **Readers**, **Writers**, **Editors**, and **Administrators**, ensuring that every article passes through a review process before publication.

Additionally, OpenArticle integrates AI-powered writing tools that help authors generate titles, improve grammar, and summarize articles.

---

# ✨ Features

## 🔐 Authentication

- Secure User Registration
- Login using JWT Authentication
- Password Encryption with bcrypt
- Protected Routes
- Role-Based Authorization

---

## 👥 User Roles

### 📚 Reader

- Browse published articles
- Read article details
- Bookmark articles
- Like / Dislike articles
- Comment on articles

### ✍️ Writer

- Create new articles
- Save drafts
- Edit articles
- Delete drafts
- Submit articles for review
- Track article status

### 📝 Editor

- Review submitted articles
- Approve articles
- Reject articles
- Send feedback to writers

### 🛡️ Admin

- Manage users
- Manage articles
- Assign user roles
- Enable / Disable accounts
- View platform statistics

---

# 🤖 AI Features

OpenArticle integrates AI to improve content quality.

- ✨ AI Title Generation
- 📝 Grammar Correction
- 📄 Article Summarization
- 💡 Writing Assistance

---

# 🔄 Article Workflow

```text
Writer
   │
   ▼
Create Draft
   │
   ▼
Submit for Review
   │
   ▼
Editor
   │
┌──┴──────────────┐
│                 │
▼                 ▼
Approved      Rejected
│                 │
▼                 ▼
Published   Returned to Writer
```

---

# 🛠 Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Axios

## Backend

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

## AI

- Groq API

---

# 📂 Project Structure

```text
OpenArticle
│
├── client/                                # React + TypeScript Frontend
│   ├── dist/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── features/
│   │   ├── layouts/
│   │   │   ├── AdminLayout.tsx
│   │   │   ├── EditorLayout.tsx
│   │   │   ├── MainLayout.tsx
│   │   │   └── WriterLayout.tsx
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   ├── auth/
│   │   │   ├── editor/
│   │   │   ├── reader/
│   │   │   ├── writer/
│   │   │   ├── Home.tsx
│   │   │   ├── LandingPage.tsx
│   │   │   ├── ArticleDetails.tsx
│   │   │   └── MyBookmarks.tsx
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── server/                                # Express + TypeScript Backend
│   ├── dist/
│   ├── src/
│   │   ├── config/
│   │   ├── modules/
│   │   │   ├── admin/
│   │   │   ├── ai/
│   │   │   ├── article/
│   │   │   ├── auth/
│   │   │   ├── bookmark/
│   │   │   ├── comment/
│   │   │   ├── feedback/
│   │   │   ├── review/
│   │   │   └── user/
│   │   ├── routes/
│   │   ├── shared/
│   │   └── app.ts
│   ├── server.ts
│   ├── package.json
│   └── tsconfig.json
│
├── README.md
└── LICENSE
```

---

# 📦 Backend Module Structure

```text
module-name/
├── controller.ts
├── service.ts
├── route.ts
├── model.ts
├── interface.ts
└── constant.ts
```

---

# 🚀 Installation

Clone the repository

```bash
git clone https://github.com/abxet/OpenArticle.git
```

Move into the project directory

```bash
cd OpenArticle
```

---

## Install Frontend

```bash
cd client
npm install
```

Run

```bash
npm run dev
```

---

## Install Backend

```bash
cd server
npm install
```

Run

```bash
npm run dev
```

---

# ⚙️ Environment Variables

## Server (.env)

```env
PORT=5000

DATABASE_URL=

JWT_SECRET=

JWT_EXPIRES_IN=7d

GROQ_API_KEY=
```

## Client (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

---

# 📸 Screenshots

## Landing Page

![Landing Page](screenshots/LandingPage.png)

---

## Home

![Home](screenshots/Home.png)

---

## Writer Dashboard

![Writer Dashboard](screenshots/Writer.png)

---

## Editor Dashboard

![Editor Dashboard](screenshots/Editor.png)

---

## Admin Dashboard

![Admin Dashboard](screenshots/Admin.png)

---

# 🌐 Deployment

| Service | Platform |
|----------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

### Live Application

**Frontend**

https://open-article-beige.vercel.app

**Backend**

https://openarticle.onrender.com

---

# 📌 Future Improvements

- Rich Text Editor
- Image Uploads
- Email Notifications
- Trending Articles
- Reading History
- AI Content Recommendation
- Multi-language Support
- Article Analytics
- User Profiles
- Dark Mode

---

# 🤝 Contributing

Contributions are welcome!

```bash
Fork the repository

Create a feature branch

Commit your changes

Push to your branch

Open a Pull Request
```

---

# 📄 License

This project is licensed under the **MIT License**.

---

<div align="center">

### 👨‍💻 Developed by Abhijeet Dewangan

⭐ If you like this project, don't forget to give it a star!

</div>