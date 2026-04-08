# Firebase Setup Instructions

## Important: Firebase Authentication Not Working?

The Google Sign-In will **NOT work** until you configure Firebase properly. Follow these steps:

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project" or use an existing project
3. Follow the setup wizard

### Step 2: Enable Authentication

1. In Firebase Console, go to **Build** > **Authentication**
2. Click "Get Started"
3. Go to **Sign-in method** tab
4. Enable **Google** provider
5. Add your email as an authorized domain if needed

### Step 3: Create Firestore Database

1. Go to **Build** > **Firestore Database**
2. Click "Create database"
3. Start in **Test mode** (for development)
4. Choose a location close to you

### Step 4: Get Your Firebase Config

1. Go to **Project Settings** (gear icon)
2. Scroll down to "Your apps"
3. Click the **Web** icon (`</>`)
4. Register your app (name it "NeuroNavi")
5. Copy the `firebaseConfig` object

### Step 5: Update src/firebase.js

Replace the placeholder values in `src/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

### Step 6: Test the Application

1. Run `npm run dev`
2. Go to http://localhost:5173
3. Click "Login" or "Get Started"
4. Click "Continue with Google"
5. Sign in with your Google account

### Troubleshooting

**Error: "Firebase: Error (auth/configuration-not-found)"**
- You haven't configured Firebase yet. Follow steps above.

**Error: "Firebase: Error (auth/unauthorized-domain)"**
- Add `localhost` to authorized domains in Firebase Console > Authentication > Settings > Authorized domains

**Google Sign-In button does nothing**
- Check browser console for errors
- Make sure you've enabled Google provider in Firebase Authentication

### Security Rules for Firestore (Production)

When deploying, update Firestore rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Need Help?

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Auth Guide](https://firebase.google.com/docs/auth/web/start)
