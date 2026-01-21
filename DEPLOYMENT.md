# ExpenseMate Deployment Guide

## Prerequisites

Before deploying, make sure you have:

1. **Firebase Project Setup**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password and Google)
   - Enable Firestore Database
   - Generate service account key for Admin SDK

2. **Required Tools**
   - Node.js (v18 or higher)
   - npm or yarn
   - Firebase CLI: `npm install -g firebase-tools`
   - Git

## Environment Variables Setup

### Frontend (.env file in /client directory)

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_API_URL=https://your-backend-url.com/api
```

### Backend (.env file in /server directory)

```env
PORT=5000
NODE_ENV=production
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_service_account_email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n"
ALLOWED_ORIGINS=https://your-frontend-url.com,https://your-custom-domain.com
```

## Deployment Options

### Option 1: Firebase Hosting (Frontend) + Render (Backend)

#### Deploy Frontend to Firebase Hosting

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase in project root**
   ```bash
   firebase init
   # Select Hosting and Firestore
   # Choose existing project
   # Set public directory to: client/dist
   # Configure as single-page app: Yes
   ```

4. **Build and Deploy**
   ```bash
   cd client
   npm run build
   cd ..
   firebase deploy --only hosting
   ```

5. **Deploy Firestore Rules**
   ```bash
   firebase deploy --only firestore:rules
   ```

#### Deploy Backend to Render

1. **Create account at [Render](https://render.com/)**

2. **Create New Web Service**
   - Connect your GitHub repository
   - Set build command: `cd server && npm install`
   - Set start command: `cd server && npm start`
   - Choose free tier

3. **Add Environment Variables**
   - Add all variables from server/.env
   - Make sure ALLOWED_ORIGINS includes your Firebase Hosting URL

4. **Deploy**
   - Render will automatically build and deploy
   - Note your backend URL

5. **Update Frontend Environment**
   - Update `VITE_API_URL` in client/.env with Render URL
   - Rebuild and redeploy frontend

### Option 2: Vercel (Frontend) + Render (Backend)

#### Deploy Frontend to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd client
   vercel
   # Follow prompts
   # Set root directory: client
   # Override build command: npm run build
   # Override output directory: dist
   ```

3. **Add Environment Variables in Vercel Dashboard**
   - Go to project settings
   - Add all VITE_ prefixed variables

4. **Redeploy**
   ```bash
   vercel --prod
   ```

#### Backend deployment same as Option 1

### Option 3: Firebase Cloud Functions (Full Stack)

1. **Initialize Functions**
   ```bash
   firebase init functions
   ```

2. **Move server code to functions directory**
   ```bash
   # Copy server files to functions/
   # Update package.json in functions/
   ```

3. **Deploy**
   ```bash
   firebase deploy --only functions,hosting
   ```

## Post-Deployment Checklist

- [ ] Test user registration and login
- [ ] Verify Google OAuth works
- [ ] Test expense CRUD operations
- [ ] Check Firestore security rules
- [ ] Verify environment variables are set correctly
- [ ] Test on mobile devices
- [ ] Check CORS configuration
- [ ] Monitor error logs
- [ ] Set up custom domain (optional)

## Monitoring and Maintenance

### Firebase Console
- Monitor Authentication users
- Check Firestore usage
- Review security rules
- Check Hosting analytics

### Backend (Render)
- Monitor logs for errors
- Check memory and CPU usage
- Set up alerts for downtime

## Troubleshooting

### CORS Errors
- Verify ALLOWED_ORIGINS includes your frontend URL
- Check backend is deployed correctly

### Authentication Issues
- Verify Firebase config is correct
- Check authorized domains in Firebase Console
- Ensure service account has proper permissions

### API Not Working
- Check backend environment variables
- Verify Firebase Admin SDK is initialized
- Check API URL in frontend .env

## Cost Estimates (Free Tier)

- **Firebase (Spark Plan)**: Free
  - 50K reads/day, 20K writes/day
  - 10GB hosting bandwidth
  - 1GB storage

- **Render (Free Tier)**:
  - 750 hours/month
  - Sleeps after inactivity
  - 512MB RAM

## Scaling Beyond Free Tier

When your app grows:
1. Upgrade Firebase to Blaze (pay-as-you-go)
2. Upgrade Render to paid plan for always-on service
3. Consider Redis for caching
4. Add CDN for static assets
5. Implement database indexing optimization
