# ApplyWise AI 🚀

An AI-powered full-stack web application that helps job seekers track applications, analyze resumes against job descriptions, and get intelligent improvement suggestions.

## 🌟 Live Demo
> Coming soon (Vercel + Render deployment)

## ✨ Features
- 🔐 JWT Authentication (register, login, protected routes)
- 📋 Job Application Tracker (add, update, delete, filter by status)
- 🤖 AI Resume Analyzer (upload PDF → get match score, missing skills, suggestions)
- 📊 Analytics Dashboard (Applied / Interview / Offer / Rejected stats)

## 🛠️ Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React.js, Vite, Tailwind CSS, Axios |
| Backend | Node.js, Express.js, REST APIs |
| Database | PostgreSQL, Prisma ORM |
| Auth | JWT, bcrypt |
| AI | Google Gemini 1.5 Flash |
| DevOps | Docker, GitHub Actions, Vercel, Render |

## 🧠 System Design
- Client-Server REST architecture
- Stateless JWT authentication
- Prisma ORM with indexed queries
- AI service abstraction layer with prompt engineering
- PDF parsing pipeline (multer → pdf-parse → Gemini)

## 🏗️ Architecture
```
React Frontend
     ↓ REST API (Axios)
Express Backend
     ↓ Prisma ORM
PostgreSQL Database
     ↓ External API
Google Gemini AI
```

## ⚙️ Local Setup

### Prerequisites
- Node.js v20+
- PostgreSQL

### Clone & Install
```bash
git clone https://github.com/JayanthSaiKaranam27/applywise-ai.git
cd applywise-ai

# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

### Environment Variables
Create `backend/.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/applywise_db"
JWT_SECRET="your_secret"
GEMINI_API_KEY="your_gemini_key"
PORT=5000
```

### Run
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

## 📁 Project Structure
```
applywise-ai/
├── backend/
│   ├── controllers/    # Business logic
│   ├── routes/         # API endpoints
│   ├── middleware/      # JWT auth
│   ├── services/       # AI service
│   └── prisma/         # DB schema
├── frontend/
│   ├── src/
│   │   ├── pages/      # Login, Register, Dashboard
│   │   ├── context/    # Auth state
│   │   └── services/   # API calls
```

## 🚧 Upcoming Features
- Resume versioning
- Interview reminders
- Email notifications
- Advanced AI scoring

## 👨‍💻 Author
Jayanth Sai Karanam


<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/8effb34b-b634-43eb-833c-5a5e813d350b" />


<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/4799be03-f136-4ecd-b73a-84f414f1c440" />

<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/423efc58-20d1-40cb-808e-a5a8e2dbee80" />


<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/6ce86a3c-0650-48b4-9c16-3e95485218e6" />



