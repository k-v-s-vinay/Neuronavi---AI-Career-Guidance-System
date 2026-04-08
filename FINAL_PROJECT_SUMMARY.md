# NeuroNavi: AI-Powered Career Navigation System

## 🚀 Project Overview
NeuroNavi is a comprehensive career development platform designed to help students and job seekers navigate their career paths using AI. It combines psychometric assessments, resume analysis, real-time job search, and personalized learning roadmaps into a single, modern web application.

## ✅ Completed Features

### 1. Authentication & User Profile
- **Secure Login**: Email/Password and Google Sign-In via Firebase Auth.
- **Profile Management**: Comprehensive profile creation including bio, skills, education, and experience.
- **Data Persistence**: All user data is securely stored in Cloud Firestore.

### 2. Psychometric Assessment
- **Interactive Test**: 6-category assessment (Analytical, Creative, Social, Emotional, Leadership, Technical).
- **Smart Scoring**: Algorithms calculate personality type and strength profile.
- **Career Matching**: Automatically matches user strengths to suitable career paths.
- **Visualization**: Radar charts and match percentages on the Dashboard.

### 3. AI Resume Analyzer
- **File Support**: Drag-and-drop support for PDF and DOCX resumes.
- **Intelligent Parsing**: Extracts text and identifies key skills and sections.
- **ATS Scoring**: Calculates an Applicant Tracking System (ATS) score (0-100).
- **Feedback**: Provides actionable suggestions to improve resume quality.
- **Storage**: Securely uploads resumes to Firebase Storage.

### 4. Real-Time Job Search
- **Job Aggregation**: Fetches real-time job listings from Adzuna API.
- **Smart Filters**: Search by role and location (pre-filled from profile).
- **Map Integration**: View job locations on an interactive Google Map.
- **Direct Application**: "Apply Now" links take users directly to job postings.

### 5. Personalized Career Roadmap
- **Dynamic Generation**: Creates a custom learning path based on the user's target career and current skills.
- **Gap Analysis**: Identifies missing skills and recommends specific milestones.
- **Course Recommendations**: Suggests relevant courses (Udemy, Coursera) for each learning stage.
- **Progress Tracking**: Visual timeline of the user's career journey.

## 🛠️ Tech Stack
- **Frontend**: React, Vite, Tailwind-like CSS variables
- **Backend/Database**: Firebase (Auth, Firestore, Storage)
- **APIs**: Adzuna (Jobs), Google Maps (Location), PDF.js (Parsing)
- **UI/UX**: Lucide React Icons, Recharts, Glassmorphism Design

## 🔑 Setup Instructions

### 1. Environment Variables
Create a `.env` file in the root directory with the following keys:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Adzuna Job API (Optional - Mock data used if missing)
VITE_ADZUNA_APP_ID=your_adzuna_app_id
VITE_ADZUNA_API_KEY=your_adzuna_api_key

# Google Maps API (Optional - Placeholder used if missing)
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

### 2. Installation & Run
```bash
npm install
npm run dev
```

## 🧪 How to Test

1.  **Register/Login**: Create an account.
2.  **Take Test**: Go to "Psychometric Test" and complete it to see your personality profile.
3.  **View Dashboard**: Check your results and career matches.
4.  **Upload Resume**: Go to "Resume Analyzer", upload a PDF, and see your score.
5.  **Find Jobs**: Go to "Jobs", search for a role, and toggle "Map View".
6.  **Get Roadmap**: Go to "Roadmap" to see your personalized learning plan.

## 📝 Notes
- If API keys are missing, the application gracefully falls back to realistic mock data, ensuring all features remain testable and demonstrable.
