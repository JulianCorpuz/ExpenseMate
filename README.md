# 💰 ExpenseMate - Personal Finance Tracker

<div align="center">

![ExpenseMate Logo](https://img.shields.io/badge/ExpenseMate-Finance%20Tracker-0ea5e9?style=for-the-badge&logo=wallet&logoColor=white)

**A modern, full-stack personal finance tracking application built with React, Firebase, and Express**

[![React](https://img.shields.io/badge/React-18.2-61dafb?style=flat&logo=react)](https://reactjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-10.7-ffca28?style=flat&logo=firebase)](https://firebase.google.com/)
[![Express](https://img.shields.io/badge/Express-4.18-000000?style=flat&logo=express)](https://expressjs.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)

[Live Demo](https://expensemate-902f3.web.app) | [Documentation](#getting-started) | [Deploy Guide](DEPLOY_LIVE.md) | [GitHub](https://github.com/JulianCorpuz/ExpenseMate)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Security](#-security)
- [Screenshots](#-screenshots)
- [Future Improvements](#-future-improvements)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

**ExpenseMate** is a production-ready, full-stack web application designed to help users track their personal finances effortlessly. Built with modern technologies and best practices, it provides a secure, intuitive, and responsive interface for managing income and expenses.

This project showcases professional-level development skills including:
- ✅ Clean architecture and modular code structure
- ✅ Secure authentication and authorization
- ✅ Real-time data synchronization
- ✅ Responsive UI/UX design
- ✅ RESTful API design
- ✅ Database security rules
- ✅ Production deployment strategies

---

## ✨ Features

### 🔐 Authentication
- **Email & Password Authentication** - Secure user registration and login
- **Google OAuth** - One-click sign-in with Google
- **Protected Routes** - Automatic redirection and route protection
- **Session Persistence** - Stay logged in across browser sessions
- **Secure Logout** - Clean session termination

### 💸 Expense Management
- **Add Transactions** - Quick entry for income and expenses
- **Edit Transactions** - Update transaction details anytime
- **Delete Transactions** - Remove unwanted entries
- **Categorization** - Organize by predefined categories
- **Notes** - Add context to each transaction
- **Date Tracking** - Historical transaction records

### 📊 Dashboard & Analytics
- **Real-time Summary** - Instant overview of financial health
- **Income Tracking** - Monitor all income sources
- **Expense Tracking** - Track all spending
- **Balance Calculation** - Automatic balance computation
- **Monthly View** - Filter by date ranges
- **Category Breakdown** - Analyze spending by category

### 🎨 UI/UX Features
- **Modern Design** - Clean, intuitive interface
- **Dark Mode** - Eye-friendly dark theme
- **Responsive Layout** - Works on all devices
- **Real-time Updates** - Instant UI feedback
- **Toast Notifications** - User-friendly alerts
- **Loading States** - Clear loading indicators
- **Empty States** - Helpful prompts for new users

### 🔒 Security Features
- **Firebase Authentication** - Industry-standard auth
- **Firestore Security Rules** - Database-level access control
- **JWT Token Verification** - Secure API requests
- **CORS Protection** - Prevent unauthorized access
- **Rate Limiting** - Protect against abuse
- **Environment Variables** - No hardcoded secrets
- **User Data Isolation** - Users can only access their data

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 18** | UI library for building interactive interfaces |
| **Vite** | Lightning-fast build tool and dev server |
| **Tailwind CSS** | Utility-first CSS framework |
| **React Router** | Client-side routing |
| **Firebase SDK** | Authentication and Firestore client |
| **Axios** | HTTP client for API requests |
| **React Hot Toast** | Toast notifications |
| **React Icons** | Icon library |
| **date-fns** | Date manipulation and formatting |

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime |
| **Express.js** | Web framework for APIs |
| **Firebase Admin SDK** | Server-side Firebase operations |
| **CORS** | Cross-origin resource sharing |
| **Helmet** | Security headers |
| **Express Rate Limit** | API rate limiting |
| **dotenv** | Environment variable management |

### Database & Auth
| Service | Purpose |
|---------|---------|
| **Firebase Authentication** | User authentication (Email/Password, Google OAuth) |
| **Cloud Firestore** | NoSQL database for storing user data and expenses |

### Deployment
| Platform | Purpose |
|----------|---------|
| **Firebase Hosting** | Frontend hosting (recommended) |
| **Vercel** | Alternative frontend hosting |
| **Render** | Backend API hosting (recommended) |
| **Firebase Cloud Functions** | Alternative serverless backend |

---

## 🏗 Architecture

### Project Structure
```
ExpenseMate/
├── client/                  # Frontend React application
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── ExpenseItem.jsx
│   │   │   ├── ExpenseModal.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── config/          # Configuration files
│   │   │   └── firebase.js
│   │   ├── context/         # React Context for state management
│   │   │   └── AuthContext.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── services/        # API and service functions
│   │   │   ├── authService.js
│   │   │   └── expenseService.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── server/                  # Backend Express API
│   ├── config/
│   │   └── firebase.js      # Firebase Admin SDK setup
│   ├── controllers/
│   │   └── expenseController.js
│   ├── middlewares/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── .env.example
│   ├── index.js
│   └── package.json
├── firestore.rules          # Firestore security rules
├── firestore.indexes.json   # Database indexes
├── firebase.json            # Firebase configuration
├── .gitignore
├── package.json             # Root package.json
├── DEPLOYMENT.md            # Deployment guide
└── README.md
```

### Database Schema

#### Users Collection
```javascript
{
  uid: string,          // Firebase Auth UID
  name: string,         // User's display name
  email: string,        // User's email
  createdAt: timestamp  // Account creation date
}
```

#### Expenses Collection
```javascript
{
  userId: string,       // Reference to user UID
  amount: number,       // Transaction amount
  category: string,     // Category (Food, Transport, etc.)
  type: string,         // "income" or "expense"
  note: string,         // Optional note
  date: string,         // Transaction date (YYYY-MM-DD)
  createdAt: timestamp  // Record creation timestamp
}
```

---

## 🚀 Getting Started

### Prerequisites

Before you begin, make sure you have these installed on your computer:
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes automatically with Node.js)
- **Git** - [Download here](https://git-scm.com/)
- A **Google account** (for Firebase)

Don't worry if you're new to this - we'll walk you through everything step by step! ☕

---

## 🔥 Firebase Setup (Easy Mode!)

Firebase is what powers our authentication and database. Think of it as the brain of our app! Let's set it up together.

### Step 1: Create Your Firebase Project (5 minutes)

1. **Go to Firebase Console**
   - Open your browser and visit: [https://console.firebase.google.com](https://console.firebase.google.com)
   - Sign in with your Google account

2. **Create a New Project**
   - Click the big **"Add project"** button (you can't miss it!)
   - Give your project a cool name (e.g., "ExpenseMate" or "MyFinanceApp")
   - Click **Continue**
   
3. **Google Analytics** (Optional)
   - You can enable or disable this - it's totally up to you!
   - Click **Continue** and then **Create project**
   - Wait about 30 seconds while Firebase sets everything up ⏳

4. **You're Done!**
   - Click **Continue** when you see "Your project is ready"
   - Welcome to your Firebase dashboard! 🎉

### Step 2: Enable Authentication (3 minutes)

Now let's set up how users will log in to your app.

1. **Navigate to Authentication**
   - In the left sidebar, click on **"Authentication"**
   - Click the **"Get started"** button

2. **Enable Email/Password Sign-In**
   - Click on **"Email/Password"** in the list
   - Toggle the **first switch** to enable it (it should turn blue)
   - Click **"Save"**
   - That's it! Users can now sign up with email and password 📧

3. **Enable Google Sign-In** (Optional but Recommended)
   - Click on **"Google"** in the sign-in providers list
   - Toggle the switch to enable it
   - Enter your **Project support email** (you can use your own email)
   - Click **"Save"**
   - Now users can sign in with one click using Google! 🔐

### Step 3: Create Firestore Database (4 minutes)

This is where all your expense data will be safely stored.

1. **Navigate to Firestore**
   - In the left sidebar, click on **"Firestore Database"**
   - Click **"Create database"**

2. **Choose Security Rules**
   - Select **"Start in production mode"** (we'll set up proper rules later)
   - Click **"Next"**

3. **Pick a Location**
   - Choose the location closest to you or your users
   - Common choices: `us-central`, `us-east1`, `europe-west`
   - ⚠️ **Important**: You can't change this later, so choose wisely!
   - Click **"Enable"**

4. **Wait for Setup**
   - Give it about 30-60 seconds to create your database
   - When it's done, you'll see an empty database screen
   - Perfect! Your database is ready! 🗄️

### Step 4: Get Your Firebase Configuration (2 minutes)

Now we need to connect your app to Firebase.

1. **Add a Web App**
   - Click the **gear icon** (⚙️) next to "Project Overview" in the sidebar
   - Click **"Project settings"**
   - Scroll down to the **"Your apps"** section
   - Click the **web icon** `</>` (it looks like this: `</> Web`)

2. **Register Your App**
   - Give it a nickname like "ExpenseMate Web"
   - You can **skip** Firebase Hosting for now
   - Click **"Register app"**

3. **Copy Your Configuration**
   - You'll see a code snippet with your Firebase config
   - It looks something like this:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIza...",
     authDomain: "your-app.firebaseapp.com",
     projectId: "your-project-id",
     // ... more config
   };
   ```
   - **Keep this page open** - we'll need it in the next step!

4. **Update Your Frontend Environment File**
   - Open the file: `client/.env` in your project
   - Replace the values with your Firebase config:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key_here
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_API_URL=http://localhost:5000/api
   ```
   - Save the file! 💾

### Step 5: Get Service Account Key (for Backend) (3 minutes)

This is the secret key that lets your backend server talk to Firebase securely.

1. **Go to Service Accounts**
   - Still in **Project Settings**, click on the **"Service accounts"** tab at the top

2. **Generate a New Key**
   - Click the **"Generate new private key"** button
   - A popup will appear warning you to keep this key safe (it's important!)
   - Click **"Generate key"**
   - A JSON file will download to your computer (usually in your Downloads folder)

3. **Move the Key File**
   - Move this JSON file to your project's root folder (next to `README.md`)
   - You can rename it to something like `firebase-admin-key.json` if you want

4. **Update Your Backend Environment File**
   - Open the JSON file you just downloaded
   - Open the file: `server/.env` in your project
   - Copy these values from the JSON file:
   ```env
   PORT=5000
   NODE_ENV=development
   FIREBASE_PROJECT_ID=your-project-id
   FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour-Private-Key-Here\n-----END PRIVATE KEY-----\n"
   ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
   ```
   - ⚠️ **Important**: Keep the `FIREBASE_PRIVATE_KEY` value in quotes and include the `\n` characters
   - Save the file! 💾

### Step 6: Deploy Security Rules (2 minutes)

These rules keep your data safe and ensure users can only see their own expenses.

1. **Install Firebase CLI** (if you haven't already)
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```
   - A browser window will open
   - Sign in with your Google account
   - Allow Firebase CLI to access your account

3. **Initialize Firebase in Your Project**
   ```bash
   firebase init firestore
   ```
   - Select: **"Use an existing project"**
   - Choose your project from the list (e.g., `expensemate-902f3`)
   - Accept the default `firestore.rules` file (press Enter)
   - Accept the default `firestore.indexes.json` file (press Enter)

4. **Deploy the Rules**
   ```bash
   firebase deploy --only firestore:rules
   firebase deploy --only firestore:indexes
   ```
   - Wait a few seconds...
   - Success! Your security rules are now live! 🔒

---

## 📦 Installation

Now that Firebase is set up, let's get your app running!

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/expensemate.git
cd expensemate
```

### 2. Install Dependencies

This will install all the packages your app needs to run.

```bash
# Install frontend dependencies
cd client
npm install

# Install backend dependencies
cd ../server
npm install

# Go back to the root folder
cd ..
```

**⏳ This might take 2-3 minutes. Time for a coffee break!**

### 3. Double-Check Your Environment Files

Make sure you've completed all the Firebase setup steps above and that both files exist:
- ✅ `client/.env` - Contains your Firebase web app config
- ✅ `server/.env` - Contains your Firebase Admin SDK config

**Pro Tip**: If you see `.env.example` files, those are just templates. You need to create the actual `.env` files yourself!

---

## ▶️ Usage

### Development Mode

You're almost there! Let's fire up your app.

**Option A: Run Everything at Once** (Recommended for beginners)

Open TWO terminal windows:

**Terminal 1 - Backend Server:**
```bash
cd server
npm run dev
```
You should see: `🚀 Server is running on port 5000`

⚠️ **IMPORTANT: Keep this terminal window open!** The backend must stay running for the app to work.

**Windows Users - Better Way to Start Backend:**
```powershell
# This opens backend in a new window that won't close accidentally
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\server'; Write-Host 'Starting Backend...' -ForegroundColor Green; node index.js"
```

**Terminal 2 - Frontend App:**
```bash
cd client
npm run dev
```
You should see: `➜ Local: http://localhost:3000/`

**🎉 Open your browser and go to** [http://localhost:3000](http://localhost:3000)

You should see the ExpenseMate landing page! Try creating an account - it should work now! 🚀

### What If Something Goes Wrong?

Don't panic! Here are common issues and fixes:

**"Cannot find module 'express'"**
- Run `npm install` in the server folder

**"Firebase error: Invalid API key"**
- Double-check your `client/.env` file
- Make sure you copied the config correctly from Firebase Console

**"Permission denied" errors**
- Make sure you deployed the Firestore security rules (Step 6)

**"Port already in use"**
- Another app is using port 3000 or 5000
- Close other apps or change the port in the config files

**Still stuck?** Check the [Troubleshooting](#-troubleshooting) section below!

---

## 📡 API Documentation

### Base URL
```
Development: http://localhost:5000/api
Production: https://your-backend-url.com/api
```

### Authentication
All expense endpoints require a valid Firebase ID token in the Authorization header:
```
Authorization: Bearer <firebase_id_token>
```

### Endpoints

#### Health Check
```http
GET /health
```
Returns server status.

#### Get All Expenses
```http
GET /api/expenses
```
**Query Parameters:**
- `startDate` (optional): Filter by start date (YYYY-MM-DD)
- `endDate` (optional): Filter by end date (YYYY-MM-DD)
- `category` (optional): Filter by category
- `type` (optional): Filter by type (income/expense)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "expense_id",
      "userId": "user_uid",
      "amount": 50.00,
      "category": "Food & Dining",
      "type": "expense",
      "note": "Lunch at restaurant",
      "date": "2026-01-21",
      "createdAt": "2026-01-21T10:30:00.000Z"
    }
  ]
}
```

#### Create Expense
```http
POST /api/expenses
```
**Request Body:**
```json
{
  "amount": 50.00,
  "category": "Food & Dining",
  "type": "expense",
  "note": "Lunch at restaurant",
  "date": "2026-01-21"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Expense created successfully",
  "data": { /* expense object */ }
}
```

#### Update Expense
```http
PUT /api/expenses/:id
```
**Request Body:**
```json
{
  "amount": 60.00,
  "note": "Updated lunch expense"
}
```

#### Delete Expense
```http
DELETE /api/expenses/:id
```

#### Get Expense Summary
```http
GET /api/expenses/summary
```
**Query Parameters:**
- `startDate` (optional)
- `endDate` (optional)

**Response:**
```json
{
  "success": true,
  "data": {
    "totalIncome": 3000.00,
    "totalExpenses": 1500.00,
    "balance": 1500.00,
    "categoryBreakdown": {
      "Food & Dining": 300.00,
      "Transportation": 200.00
    },
    "transactionCount": 25
  }
}
```

---

## 🚢 Deployment

For detailed deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md).

### Quick Deploy Options

#### Option 1: Firebase Hosting + Render (Recommended)
1. **Frontend**: Deploy to Firebase Hosting
2. **Backend**: Deploy to Render
3. **Database**: Firebase Firestore (managed)

#### Option 2: Vercel + Render
1. **Frontend**: Deploy to Vercel
2. **Backend**: Deploy to Render
3. **Database**: Firebase Firestore (managed)

### Deployment Checklist
- [ ] Set up Firebase project
- [ ] Configure environment variables
- [ ] Deploy Firestore security rules
- [ ] Build frontend for production
- [ ] Deploy frontend to hosting provider
- [ ] Deploy backend to server provider
- [ ] Update API_URL in frontend env
- [ ] Test all functionality
- [ ] Monitor for errors

---

## 🔐 Security

### Implemented Security Measures

1. **Authentication**
   - Firebase Authentication for secure user management
   - JWT token verification on all API requests
   - Protected routes on frontend

2. **Database Security**
   - Firestore security rules enforce user data isolation
   - Users can only read/write their own data
   - Validation rules for data integrity

3. **API Security**
   - CORS configuration to prevent unauthorized access
   - Rate limiting to prevent abuse
   - Helmet.js for security headers
   - Input validation and sanitization

4. **Environment Security**
   - All sensitive data in environment variables
   - .env files excluded from git
   - Separate configs for dev and production

### Firestore Security Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /expenses/{expenseId} {
      allow read, write: if request.auth != null 
        && resource.data.userId == request.auth.uid;
    }
  }
}
```

---

## 📸 Screenshots

### Landing Page
*A beautiful, responsive landing page with clear call-to-actions*

### Login/Register
*Secure authentication with email/password and Google OAuth*

### Dashboard
*Clean dashboard showing financial overview with real-time updates*

### Add Transaction
*Intuitive modal for adding income and expenses*

### Dark Mode
*Eye-friendly dark theme for comfortable viewing*

---

## 🔮 Future Improvements

### Features
- [ ] Budget planning and alerts
- [ ] Recurring transactions
- [ ] Export data to CSV/PDF
- [ ] Data visualization with charts
- [ ] Mobile app (React Native)
- [ ] Multi-currency support
- [ ] Receipt image upload
- [ ] Spending insights and recommendations
- [ ] Savings goals tracking
- [ ] Bill reminders

### Technical Enhancements
- [ ] Add unit and integration tests
- [ ] Implement caching with Redis
- [ ] Add search functionality
- [ ] Pagination for large datasets
- [ ] Offline support with PWA
- [ ] Real-time notifications
- [ ] Performance optimizations
- [ ] Accessibility improvements (WCAG compliance)
- [ ] Internationalization (i18n)
- [ ] Analytics integration

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style and conventions
- Write meaningful commit messages
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation as needed

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourusername)
- Portfolio: [your-portfolio.com](https://your-portfolio.com)

---

## 🙏 Acknowledgments

- React team for the amazing library
- Firebase for the powerful backend services
- Tailwind CSS for the utility-first CSS framework
- All open-source contributors

---

## � Troubleshooting

Having issues? Don't worry - we've all been there! Here are solutions to common problems:

### Frontend Issues

**Problem: "Module not found" errors**
```bash
# Solution: Reinstall dependencies
cd client
rm -rf node_modules package-lock.json
npm install
```

**Problem: White screen or "Failed to fetch"**
- Check if the backend server is running (port 5000)
- Verify `VITE_API_URL` in `client/.env` is set to `http://localhost:5000/api`
- Open browser console (F12) to see detailed error messages

**Problem: "Firebase: Error (auth/...)"**
- Make sure you enabled Email/Password authentication in Firebase Console
- For Google sign-in errors, check that Google provider is enabled
- Verify all Firebase config values in `client/.env` are correct

### Backend Issues

**Problem: "Cannot connect to server" after signing in** ⚠️ IMPORTANT
This is the most common issue! The backend server stops when you close its terminal window.

**Solution:**
```powershell
# On Windows, start backend in a new persistent window:
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'C:\Users\YOUR_USERNAME\Desktop\ExpenseMate\server'; node index.js"

# Replace YOUR_USERNAME with your actual Windows username
```

**How to keep backend running:**
1. The backend MUST run in its own terminal window
2. Do NOT close the backend terminal window
3. Keep it running in the background while using the app
4. You should see: `🚀 Server is running on port 5000`

**Quick Test - Is backend running?**
```powershell
# Run this to check if backend is alive:
Test-NetConnection -ComputerName localhost -Port 5000 -InformationLevel Quiet
# If it returns "True" ✅ backend is running
# If it returns "False" ❌ backend is stopped - restart it
```

**Problem: "Cannot find package 'express'"**
```bash
# Solution: Install backend dependencies
cd server
npm install
```

**Problem: "FirebaseAppError: Service account object..."**
- Check that `server/.env` has the correct Firebase credentials
- Make sure the private key is wrapped in quotes and contains `\n` characters
- Verify the project ID matches your Firebase project

**Problem: Backend starts but immediately stops**
- This happens when running `node index.js` with `isBackground: true`
- Use the `Start-Process` command shown above instead
- Or run `node index.js` directly in a terminal and leave it open

**Problem: "Port 5000 already in use"**
```bash
# Solution: Kill the process using port 5000
# On Windows:
netstat -ano | findstr :5000
taskkill /PID <process_id> /F

# On Mac/Linux:
lsof -ti:5000 | xargs kill
```

### Database Issues

**Problem: "Permission denied" when accessing Firestore**
- Deploy security rules: `firebase deploy --only firestore:rules`
- Make sure you're logged in: `firebase login`
- Check that rules were deployed successfully in Firebase Console

**Problem: "Missing or insufficient permissions"**
- This usually means security rules are blocking access
- Make sure the user is logged in
- Verify that Firestore security rules were deployed

### Authentication Issues

**Problem: "Cannot connect to server" right after Google Sign-In** 🔥
This means you haven't enabled Google Authentication in Firebase Console yet!

**Solution - Enable Google Sign-In:**
1. Go to [Firebase Console - Authentication](https://console.firebase.google.com)
2. Select your project (`expensemate-902f3` or whatever your project name is)
3. Click "Authentication" in the left menu
4. Click "Sign-in method" tab
5. Find "Google" and click it
6. Toggle "Enable" to ON
7. Enter your support email (your Gmail address)
8. Click "Save"
9. Refresh your app and try signing in again!

**Problem: "Cannot connect to server" with Email/Password sign-in**
- Make sure Email/Password authentication is enabled (same steps as above)
- Check that the backend server is running (see Backend Issues section above)
- Verify Firebase credentials in both `client/.env` and `server/.env`

**Problem: Can't create account - no error message**
- Open browser console (F12) to see the actual error
- Check that Firebase Authentication is enabled
- Make sure Email/Password provider is turned on in Firebase Console

**Problem: "Unauthorized domain"**
- Go to Firebase Console > Authentication > Settings
- Add your domain to "Authorized domains" (e.g., `localhost`)

**Problem: "Firebase: Error (auth/configuration-not-found)"**
- This means Google Sign-In is not properly configured
- Follow the "Enable Google Sign-In" steps above
- Make sure you saved the changes in Firebase Console

### General Tips

1. **Always check the console**
   - Frontend: Press F12 in your browser
   - Backend: Look at the terminal where the server is running

2. **Restart everything**
   - Sometimes the best solution is to stop both servers (Ctrl+C)
   - Then start them again

3. **Check your environment files**
   - Make sure `.env` files exist (not just `.env.example`)
   - Verify all values are filled in correctly
   - No extra spaces or quotes where they shouldn't be

4. **Clear your cache**
   - Sometimes old data gets stuck
   - In your browser: Ctrl+Shift+Delete → Clear cache

5. **Still stuck?**
   - Check the [Issues](https://github.com/yourusername/expensemate/issues) page
   - Create a new issue with:
     - What you're trying to do
     - What error you're seeing
     - What you've already tried

---

## 🎓 New to Development?

If this is your first time setting up a full-stack app, congratulations on making it this far! 🎉

Here are some helpful tips:

- **Take breaks**: Setting up takes time. Don't rush!
- **Read error messages**: They usually tell you exactly what's wrong
- **Google is your friend**: Copy error messages and search them
- **Ask for help**: Everyone was a beginner once!

---

## �📞 Support

If you have any questions or need help:
- Open an issue on GitHub
- Email: your.email@example.com
- Twitter: [@yourusername](https://twitter.com/yourusername)

---

<div align="center">

**⭐ Star this repo if you found it helpful! ⭐**

Made with ❤️ and lots of ☕

</div>
