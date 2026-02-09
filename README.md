# ApplyWise AI 🚀

**ApplyWise AI** is an AI-powered full-stack web application that helps job seekers track applications, analyze resumes against job descriptions, and optimize their job search using intelligent insights.

This project demonstrates **end-to-end product engineering**, covering frontend, backend, database design, AI integration, system design fundamentals, and cloud deployment.

---

## 🌟 Why ApplyWise AI?

Job seekers often apply to multiple roles without clear visibility into:
- Application status and follow-ups  
- Resume relevance for each job  
- Skill gaps causing rejections  

ApplyWise AI solves this by combining **structured tracking** with **AI-driven resume analysis**.

---

## ✨ Features

### 🔐 Authentication & Security
- User signup & login
- JWT-based authentication
- Secure password hashing
- Protected routes

### 📋 Job Application Management
- Add, update, and delete applications
- Track status (Applied, Interview, Rejected, Offer)
- Search and filter applications

### 📄 Resume Management
- Upload resume (PDF)
- Extract and store resume content
- Associate resumes with applications

### 🤖 AI-Powered Resume Insights
- Resume vs Job Description match score
- Missing skills and keywords
- Resume improvement suggestions
- NLP-based text analysis

### 📊 Analytics Dashboard
- Application status distribution
- Interview success rate
- Skill gap trends
- AI match score analytics

---

## 🛠️ Tech Stack

### Frontend
- React.js (Vite / Next.js)
- Tailwind CSS
- Axios
- Chart.js / Recharts

### Backend
- Node.js
- Express.js
- RESTful APIs
- JWT Authentication
- Role-based access control

### Database
- PostgreSQL
- Prisma ORM

### AI & NLP
- OpenAI / Gemini API
- Prompt engineering
- Text similarity analysis

### DevOps & Deployment
- Git & GitHub
- Docker (basic setup)
- GitHub Actions (CI/CD)
- Frontend: Vercel
- Backend: Render / Railway
- Database: Supabase / Neon

---

## 🧠 System Design Concepts Covered

- Client–Server Architecture
- REST API Design
- Authentication & Authorization
- Database Normalization & Indexing
- API Rate Limiting
- Caching Strategies
- Scalable AI Service Integration
- Cost vs Latency Trade-offs

---

## 🏗️ High-Level Architecture

Client (React)
|
| REST APIs
|
Server (Node.js + Express)
|
| Prisma ORM
|
PostgreSQL Database
|
| External Calls
|
AI Service (LLM API)

---

## 📁 Project Structure

applywise-ai/
│
├── frontend/
│ ├── src/
│ ├── components/
│ ├── pages/
│ └── services/
│
├── backend/
│ ├── controllers/
│ ├── routes/
│ ├── services/
│ ├── middleware/
│ └── prisma/
│
├── docs/
│ ├── architecture.md
│ ├── api-spec.md
│
├── docker-compose.yml
└── README.md

---

## ⚙️ Local Setup

### Prerequisites
- Node.js (v18+)
- PostgreSQL
- Git

### Clone Repository
bash
git clone https://github.com/<your-username>/applywise-ai.git
cd applywise-ai

🚧 Future Enhancements

Resume versioning

Interview reminders & notifications

Email integration

Multi-user / team support

Advanced AI scoring models
