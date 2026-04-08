# NeuroNavi Project Documentation

## 1. Project Overview
NeuroNavi is an AI-Powered Career Navigation System designed to help users navigate their career paths using advanced tools like resume analysis, career roadmaps, job suggestions, and psychometric testing. The application provides a modern, responsive user interface with a focus on visual excellence and user experience.

## 2. Technology Stack

### Frontend
*   **Framework**: React (v19)
*   **Build Tool**: Vite (v7)
*   **Language**: JavaScript (ES Modules)
*   **Styling**: Vanilla CSS
    *   CSS Variables for theming
    *   Flexbox & Grid for layouts
    *   Glassmorphism design effects
    *   Responsive media queries
*   **Routing**: React Router DOM (v7)
*   **Icons**: Lucide React
*   **Charts**: Recharts

### Backend & Services
*   **Authentication**: Firebase Authentication (Email/Password, Google Auth support capability)
*   **Database**: Firebase Firestore (NoSQL database for storing user profiles, test results, and app data)
*   **Maps**: Google Maps JavaScript API (via `@react-google-maps/api`)
*   **AI & Processing**: 
    *   **Resume Parsing**: Client-side parsing using `pdf-parse` (PDFs) and `mammoth` (DOCX).
    *   **AI Integration**: Logic for AI features (Chatbot, Roadmap generation) is handled via service layers, likely integrating with Gemini or OpenAI APIs.

## 3. Project Structure

```
capstone-project/
├── public/                 # Static assets (favicons, manifest, etc.)
├── src/
│   ├── assets/             # Project images and media
│   ├── components/         # Reusable UI components
│   │   ├── Footer.jsx      # Application footer
│   │   ├── JobMap.jsx      # Google Maps integration for job visualization
│   │   ├── Navbar.jsx      # Main navigation bar
│   │   └── ProtectedRoute.jsx # HOC for protecting authenticated routes
│   ├── context/            # React Context API
│   │   └── AuthContext.jsx # Manages user authentication state globally
│   ├── pages/              # Main application views
│   │   ├── About.jsx       # About Us page
│   │   ├── AIChatbot.jsx   # AI Career Assistant interface
│   │   ├── CareerRoadmap.jsx # Dynamic career path generator
│   │   ├── Dashboard.jsx   # User dashboard with stats and quick links
│   │   ├── Home.jsx        # Landing page
│   │   ├── JobSuggestions.jsx # Job recommendation engine
│   │   ├── Login.jsx       # User login page
│   │   ├── Profile.jsx     # User profile management
│   │   ├── PsychometricTest.jsx # Personality/Skills assessment
│   │   ├── Register.jsx    # User registration page
│   │   └── ResumeAnalyzer.jsx # Resume upload and analysis tool
│   ├── services/           # Business logic and API integration
│   │   ├── jobService.js   # Logic for fetching and managing job data
│   │   └── roadmapService.js # Logic for generating career roadmaps
│   ├── App.jsx             # Main App component with Route definitions
│   ├── App.css             # App-specific styles
│   ├── firebase.js         # Firebase initialization and configuration
│   ├── index.css           # Global styles, variables, and resets
│   └── main.jsx            # Application entry point
├── .env                    # Environment variables (API keys, config)
├── package.json            # Project dependencies and scripts
└── vite.config.js          # Vite configuration settings
```

## 4. Key Features & Modules

### Authentication Module
*   **Login/Register**: Secure user authentication using Firebase.
*   **State Management**: `AuthContext` provides user state throughout the app.
*   **Security**: `ProtectedRoute` component prevents unauthorized access to private pages.

### Core Tools
1.  **Resume Analyzer**: 
    *   Uploads PDF/DOCX files.
    *   Extracts text using `pdf-parse`/`mammoth`.
    *   Analyzes content for keywords and formatting (AI-driven).
2.  **Career Roadmap**: 
    *   Generates personalized step-by-step career paths.
    *   Visualizes milestones and requirements.
3.  **Job Suggestions**: 
    *   Recommends jobs based on user profile.
    *   Displays job locations interactively on Google Maps.
4.  **Psychometric Test**: 
    *   Interactive questionnaire to assess personality and career fit.
    *   Calculates and saves results to the user profile.
5.  **AI Chatbot**: 
    *   Conversational interface for career advice and app navigation help.

### Dashboard
*   **Overview**: Central hub displaying user stats (Profile Match, Applications).
*   **Visualizations**: Charts using `recharts` to show progress and metrics.
*   **Quick Actions**: Direct links to all main tools.

## 5. Setup & Installation

### Prerequisites
*   Node.js (v16+ recommended)
*   npm or yarn

### Installation Steps
1.  **Clone/Navigate to repository**:
    ```bash
    cd "e:/CAPSTONE PROJECT/capstone project"
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Configuration**:
    Ensure a `.env` file exists in the root directory with the following keys:
    ```env
    VITE_FIREBASE_API_KEY=your_api_key
    VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
    VITE_FIREBASE_PROJECT_ID=your_project_id
    VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
    VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
    VITE_FIREBASE_APP_ID=your_app_id
    VITE_GOOGLE_MAPS_API_KEY=your_maps_api_key
    # Add any other required API keys (e.g., Gemini/OpenAI)
    ```

4.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    The app will typically run at `http://localhost:5173`.

5.  **Build for Production**:
    ```bash
    npm run build
    ```

## 6. Dependencies

### Production Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.2.0 | Core UI library |
| `react-dom` | ^19.2.0 | React DOM rendering |
| `react-router-dom` | ^7.9.6 | Client-side routing |
| `firebase` | ^12.6.0 | Backend services (Auth, DB) |
| `@react-google-maps/api` | ^2.20.7 | Google Maps integration |
| `recharts` | ^3.5.1 | Charting library |
| `lucide-react` | ^0.555.0 | Icon set |
| `react-dropzone` | ^14.3.8 | Drag-and-drop file uploads |
| `pdf-parse` | ^2.4.5 | PDF text extraction |
| `mammoth` | ^1.11.0 | DOCX text extraction |
| `pdfjs-dist` | ^5.4.394 | PDF handling utility |

### Development Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| `vite` | ^7.2.4 | Next-gen frontend tooling |
| `@vitejs/plugin-react` | ^5.1.1 | React plugin for Vite |
| `eslint` | ^9.39.1 | Code linting |
| `globals` | ^16.5.0 | Global variable definitions for linting |
