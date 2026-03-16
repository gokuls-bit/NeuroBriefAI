# NeuroBrief AI - Professional AI Resume Builder SaaS

NeuroBrief AI is a production-ready, full-stack platform designed to help candidates build world-class, ATS-optimized resumes using the power of Google Gemini 1.5 Pro.

## 🚀 Features

- **AI Resume Generation**: Convert raw text/experience into polished bullet points and summaries.
- **ATS Scoring**: Get real-time feedback and a score out of 100 for your resume.
- **Job Description Matching**: Match your resume against specific job requirements.
- **Premium Templates**: Choose from 4 designer-made templates (Minimal, Modern, Tech, ATS-First).
- **PDF Export**: Generate high-quality A4 PDFs using Puppeteer.
- **Full Authentication**: Email/Password, Google, and GitHub OAuth support.
- **Resume Versioning**: Save and manage different versions of your career journey.

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: ShadCN UI
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod

### Backend
- **Engine**: Node.js + Express.js
- **Database**: MongoDB (Mongoose)
- **AI**: Google Gemini API (gemini-1.5-pro)
- **PDF Generation**: Puppeteer
- **Auth**: JWT, Passport.js, bcrypt

## ⚙️ Installation

### 1. Clone the repository
```bash
git clone https://github.com/gokuls-bit/NeuroBriefAI.git
cd NeuroBriefAI/ai-resume-builder
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update your .env with valid credentials
npm run dev
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```

## 📄 License
This project is licensed under the MIT License.
