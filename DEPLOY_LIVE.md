# 🚀 ExpenseMate - Quick Deployment Guide

## Prerequisites
- GitHub account
- Vercel account (free tier)
- Firebase project created and configured
- All Firebase services enabled (Authentication, Firestore)

---

## Step 1: Deploy Backend to Vercel (5 minutes)

### 1.1 Create Vercel Account
- Go to [vercel.com](https://vercel.com)
- Sign up with GitHub

### 1.2 Import Project
1. Click **"Add New"** → **"Project"**
2. Import your GitHub repository: `JulianCorpuz/ExpenseMate`
3. **Root Directory**: `server`
4. **Framework Preset**: Other
5. **Build Command**: Leave empty
6. **Output Directory**: Leave empty

### 1.3 Configure Environment Variables
Click **"Environment Variables"** and add these:

```
NODE_ENV = production
FIREBASE_PROJECT_ID = expensemate-902f3
FIREBASE_CLIENT_EMAIL = firebase-adminsdk-fbsvc@expensemate-902f3.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY = [Your Firebase private key from the JSON file]
ALLOWED_ORIGINS = https://expensemate-902f3.web.app,https://expensemate-902f3.firebaseapp.com
```

**⚠️ Important for FIREBASE_PRIVATE_KEY:**
- Copy the entire private key including `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----`
- Keep the `\n` characters as-is
- Wrap in quotes

### 1.4 Deploy
- Click **"Deploy"**
- Wait 2-3 minutes
- Copy your deployment URL (e.g., `https://expensemate-api.vercel.app`)

---

## Step 2: Update Frontend Configuration (2 minutes)

### 2.1 Create Production Environment File
In `client/` directory, create `.env.production`:

```env
VITE_FIREBASE_API_KEY=AIzaSyCFmm1cZ71jFhQyEzPqJU4KF7WzM9tLOgo
VITE_FIREBASE_AUTH_DOMAIN=expensemate-902f3.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=expensemate-902f3
VITE_FIREBASE_STORAGE_BUCKET=expensemate-902f3.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=[Your sender ID]
VITE_FIREBASE_APP_ID=[Your app ID]
VITE_API_URL=https://your-vercel-url.vercel.app/api
```

**Replace:**
- `https://your-vercel-url.vercel.app` with your actual Vercel deployment URL from Step 1.4

---

## Step 3: Deploy Frontend to Firebase Hosting (3 minutes)

### 3.1 Install Firebase CLI (if not installed)
```powershell
npm install -g firebase-tools
```

### 3.2 Login to Firebase
```powershell
firebase login
```

### 3.3 Initialize Firebase (if not done)
```powershell
cd C:\Users\maric\Desktop\ExpenseMate
firebase init hosting
```

Select:
- Use existing project: `expensemate-902f3`
- Public directory: `client/dist`
- Single-page app: `Yes`
- GitHub deploys: `No`

### 3.4 Build Frontend
```powershell
cd client
npm run build
```

### 3.5 Deploy to Firebase
```powershell
cd ..
firebase deploy --only hosting
```

### 3.6 Get Your Live URL
After deployment completes, you'll see:
```
✔  Deploy complete!

Project Console: https://console.firebase.google.com/project/expensemate-902f3/overview
Hosting URL: https://expensemate-902f3.web.app
```

---

## Step 4: Update CORS in Vercel (1 minute)

Go back to Vercel:
1. Go to your project → **Settings** → **Environment Variables**
2. Edit `ALLOWED_ORIGINS`
3. Update with your Firebase Hosting URL:
   ```
   https://expensemate-902f3.web.app,https://expensemate-902f3.firebaseapp.com
   ```
4. **Redeploy** (click the three dots → Redeploy)

---

## Step 5: Deploy Firestore Security Rules (1 minute)

```powershell
firebase deploy --only firestore:rules,firestore:indexes
```

---

## 🎉 Your App is Live!

### Access Your App:
**Live URL:** https://expensemate-902f3.web.app

### API Health Check:
**Backend URL:** https://your-vercel-url.vercel.app/health

---

## 📝 Post-Deployment Checklist

- [ ] Frontend loads correctly
- [ ] Can sign in with email/password
- [ ] Can sign in with Google
- [ ] Can add expenses
- [ ] Can view dashboard
- [ ] Can edit/delete expenses
- [ ] Dark mode works
- [ ] Responsive on mobile

---

## 🐛 Troubleshooting

### "Cannot connect to server"
- Check backend is deployed: Visit `https://your-vercel-url.vercel.app/health`
- Verify `VITE_API_URL` in `.env.production` matches your Vercel URL
- Check CORS: Make sure `ALLOWED_ORIGINS` includes your Firebase URL

### "Firebase Error"
- Ensure Firestore security rules are deployed
- Check Firebase Authentication is enabled
- Verify Firestore database is created

### "Permission Denied"
- Deploy security rules: `firebase deploy --only firestore:rules`
- Check rules in Firebase Console

---

## 🔄 Future Updates

To update your live app:

### Update Frontend:
```powershell
cd client
npm run build
cd ..
firebase deploy --only hosting
```

### Update Backend:
- Push changes to GitHub
- Vercel will auto-deploy

---

## 📊 Monitor Your App

### Vercel Dashboard:
- View deployment logs
- Monitor API requests
- Check errors

### Firebase Console:
- Monitor authentication
- View Firestore usage
- Check hosting analytics

---

**🎊 Congratulations! ExpenseMate is now live and accessible worldwide!**
