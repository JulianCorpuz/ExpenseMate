# 🚀 Quick Setup Guide for ExpenseMate

This guide will help you get ExpenseMate up and running in under 10 minutes!

## Step 1: Prerequisites Check ✅

Make sure you have installed:
- [ ] Node.js (v18+): Run `node --version`
- [ ] npm: Run `npm --version`
- [ ] Git: Run `git --version`

If missing, install from:
- Node.js & npm: https://nodejs.org/
- Git: https://git-scm.com/

## Step 2: Firebase Setup 🔥

### 2.1 Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Add project" or "Create a project"
3. Enter project name: "ExpenseMate" (or your choice)
4. Disable Google Analytics (optional)
5. Click "Create project"

### 2.2 Enable Authentication
1. In Firebase Console, click "Authentication" in the left sidebar
2. Click "Get started"
3. Click "Sign-in method" tab
4. Enable **Email/Password**:
   - Click on "Email/Password"
   - Toggle "Enable"
   - Click "Save"
5. Enable **Google**:
   - Click on "Google"
   - Toggle "Enable"
   - Enter support email
   - Click "Save"

### 2.3 Create Firestore Database
1. Click "Firestore Database" in the left sidebar
2. Click "Create database"
3. Select "Start in production mode"
4. Choose a location (closest to you)
5. Click "Enable"

### 2.4 Get Web App Configuration
1. Click the gear icon ⚙️ next to "Project Overview"
2. Click "Project settings"
3. Scroll down to "Your apps"
4. Click the web icon `</>`
5. Register app:
   - App nickname: "ExpenseMate Web"
   - Don't check "Firebase Hosting"
   - Click "Register app"
6. **IMPORTANT**: Copy the firebaseConfig object
   ```javascript
   const firebaseConfig = {
     apiKey: "...",
     authDomain: "...",
     projectId: "...",
     storageBucket: "...",
     messagingSenderId: "...",
     appId: "..."
   };
   ```
7. Click "Continue to console"

### 2.5 Generate Service Account Key (for Backend)
1. Still in Project Settings
2. Click "Service accounts" tab
3. Click "Generate new private key"
4. Click "Generate key"
5. A JSON file will download - **KEEP THIS SAFE!**

## Step 3: Install Project 📦

Open your terminal and run:

```bash
# Clone the repository
cd Desktop
cd ExpenseMate

# Install all dependencies
npm run install:all
```

This will install dependencies for root, client, and server.

## Step 4: Configure Environment Variables 🔧

### 4.1 Frontend Configuration

1. Navigate to client folder:
   ```bash
   cd client
   ```

2. Create `.env` file:
   ```bash
   # On Windows:
   copy .env.example .env
   
   # On Mac/Linux:
   cp .env.example .env
   ```

3. Open `client/.env` in your code editor

4. Fill in the values from Step 2.4:
   ```env
   VITE_FIREBASE_API_KEY=your_apiKey_here
   VITE_FIREBASE_AUTH_DOMAIN=your_authDomain_here
   VITE_FIREBASE_PROJECT_ID=your_projectId_here
   VITE_FIREBASE_STORAGE_BUCKET=your_storageBucket_here
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messagingSenderId_here
   VITE_FIREBASE_APP_ID=your_appId_here
   VITE_API_URL=http://localhost:5000/api
   ```

5. Save the file

### 4.2 Backend Configuration

1. Navigate to server folder:
   ```bash
   cd ../server
   ```

2. Create `.env` file:
   ```bash
   # On Windows:
   copy .env.example .env
   
   # On Mac/Linux:
   cp .env.example .env
   ```

3. Open `server/.env` in your code editor

4. Open the service account JSON file from Step 2.5

5. Fill in the values:
   ```env
   PORT=5000
   NODE_ENV=development
   FIREBASE_PROJECT_ID=your_project_id_from_json
   FIREBASE_CLIENT_EMAIL=your_client_email_from_json
   FIREBASE_PRIVATE_KEY="paste_entire_private_key_here_with_quotes"
   ALLOWED_ORIGINS=http://localhost:3000
   ```

   **Important for FIREBASE_PRIVATE_KEY:**
   - Keep the quotes around it
   - Include the entire key from `-----BEGIN PRIVATE KEY-----` to `-----END PRIVATE KEY-----`
   - Keep the `\n` characters as-is

6. Save the file

## Step 5: Deploy Firestore Rules 🔒

1. Open terminal in project root:
   ```bash
   cd ..  # Go back to project root
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```
   - This will open a browser
   - Sign in with your Google account
   - Grant permissions

3. Initialize Firebase:
   ```bash
   firebase init
   ```
   - Use arrow keys and space to select
   - Select: **Firestore** and **Hosting**
   - Press Enter
   - Select: **Use an existing project**
   - Choose your ExpenseMate project
   - For Firestore rules: Press Enter (use default: firestore.rules)
   - For Firestore indexes: Press Enter (use default: firestore.indexes.json)
   - For public directory: Type `client/dist` and press Enter
   - Configure as SPA: Type `y` and press Enter
   - Set up GitHub deploys: Type `n` and press Enter

4. Deploy security rules:
   ```bash
   firebase deploy --only firestore
   ```

## Step 6: Run the Application 🎉

### Option A: Run both servers together (Recommended)
```bash
# From project root
npm run dev
```

### Option B: Run servers separately

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
Server runs on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```
App opens on http://localhost:3000

## Step 7: Test the Application 🧪

1. **Open browser**: Navigate to http://localhost:3000
2. **Register**: Click "Get Started" and create an account
3. **Test Auth**: Try logging out and logging in
4. **Test Google Auth**: Try "Sign in with Google"
5. **Add Transaction**: Click "Add Transaction" and create an expense
6. **Verify Dashboard**: Check that the summary updates
7. **Test Dark Mode**: Toggle dark mode in the navbar
8. **Test Filters**: Try filtering transactions by date/category

## Troubleshooting 🔧

### Issue: "Module not found"
**Solution**: Run `npm install` in the affected directory (client or server)

### Issue: "Firebase: Error (auth/invalid-api-key)"
**Solution**: Check your `client/.env` file - make sure all Firebase config values are correct

### Issue: "Unauthorized - Invalid token"
**Solution**: 
1. Check `server/.env` has correct service account details
2. Make sure private key is properly formatted with quotes
3. Restart the backend server

### Issue: Backend can't connect
**Solution**: 
1. Verify server is running on port 5000
2. Check `VITE_API_URL` in `client/.env` is `http://localhost:5000/api`
3. Check CORS settings in `server/index.js`

### Issue: Firestore permission denied
**Solution**: 
1. Run `firebase deploy --only firestore:rules` again
2. Check Firebase Console > Firestore > Rules to verify they're deployed
3. Make sure you're logged in (check dev console for auth errors)

### Issue: Port already in use
**Solution**: 
1. Find process using the port: `netstat -ano | findstr :5000` (Windows) or `lsof -i :5000` (Mac/Linux)
2. Kill the process or change PORT in `server/.env`

## Next Steps 📚

1. **Read the full README**: Check out [README.md](README.md) for complete documentation
2. **Explore the code**: Understand the architecture and components
3. **Customize**: Add your own features and modifications
4. **Deploy**: Follow [DEPLOYMENT.md](DEPLOYMENT.md) when ready for production

## Need Help? 💡

- Check the full [README.md](README.md)
- Review [DEPLOYMENT.md](DEPLOYMENT.md) for deployment issues
- Open an issue on GitHub
- Check Firebase Console for authentication/database issues

---

**Congratulations! 🎉 You've successfully set up ExpenseMate!**

Happy tracking! 💰
