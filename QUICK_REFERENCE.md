# 📚 ExpenseMate - Quick Reference Guide

## 🚀 Quick Commands

### Development
```bash
# Install all dependencies
npm run install:all

# Run both frontend and backend
npm run dev

# Run frontend only
cd client && npm run dev

# Run backend only
cd server && npm run dev

# Build for production
cd client && npm run build
```

### Deployment
```bash
# Login to Firebase
firebase login

# Deploy frontend to Firebase Hosting
firebase deploy --only hosting

# Deploy Firestore rules
firebase deploy --only firestore:rules

# Deploy Firestore indexes
firebase deploy --only firestore:indexes
```

---

## 🔧 Configuration Files

### Frontend Environment (client/.env)
```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_API_URL=http://localhost:5000/api
```

### Backend Environment (server/.env)
```env
PORT=5000
NODE_ENV=development
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
ALLOWED_ORIGINS=http://localhost:3000
```

---

## 🌐 API Endpoints

### Base URL
- Development: `http://localhost:5000`
- Production: `your-backend-url.com`

### Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/health` | No | Health check |
| GET | `/api/expenses` | Yes | Get all expenses |
| POST | `/api/expenses` | Yes | Create expense |
| PUT | `/api/expenses/:id` | Yes | Update expense |
| DELETE | `/api/expenses/:id` | Yes | Delete expense |
| GET | `/api/expenses/summary` | Yes | Get summary |

### Query Parameters (GET /api/expenses)
- `startDate`: YYYY-MM-DD
- `endDate`: YYYY-MM-DD
- `category`: Category name
- `type`: income or expense

---

## 📁 Project Structure

```
ExpenseMate/
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── config/       # Firebase config
│   │   ├── context/      # React Context
│   │   ├── pages/        # Page components
│   │   └── services/     # API services
│   └── .env             # Frontend environment
├── server/              # Express backend
│   ├── config/          # Firebase Admin
│   ├── controllers/     # Business logic
│   ├── middlewares/     # Auth middleware
│   ├── routes/          # API routes
│   └── .env            # Backend environment
└── firestore.rules     # Database security
```

---

## 🎨 Available Categories

1. Food & Dining
2. Transportation
3. Shopping
4. Entertainment
5. Bills & Utilities
6. Healthcare
7. Education
8. Salary
9. Freelance
10. Investment
11. Other

---

## 🔐 Security Checklist

- [ ] Firebase Authentication enabled
- [ ] Firestore security rules deployed
- [ ] Environment variables configured
- [ ] CORS origins whitelisted
- [ ] Rate limiting enabled
- [ ] JWT tokens verified
- [ ] HTTPS in production
- [ ] Service account key secured

---

## 🐛 Common Issues & Solutions

### Frontend won't start
```bash
cd client
rm -rf node_modules package-lock.json
npm install
```

### Backend errors
```bash
cd server
rm -rf node_modules package-lock.json
npm install
```

### Firebase auth errors
- Check Firebase config in `client/.env`
- Verify enabled auth methods in Firebase Console
- Check authorized domains

### API connection errors
- Verify backend is running on port 5000
- Check `VITE_API_URL` in `client/.env`
- Check CORS settings in `server/index.js`

### Firestore permission denied
- Deploy security rules: `firebase deploy --only firestore:rules`
- Check user is authenticated
- Verify rules in Firebase Console

---

## 📊 Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + Vite |
| **Styling** | Tailwind CSS |
| **Routing** | React Router v6 |
| **Backend** | Node.js + Express |
| **Database** | Firebase Firestore |
| **Auth** | Firebase Authentication |
| **Hosting** | Firebase / Vercel |

---

## 🔗 Useful Links

### Documentation
- [React Docs](https://react.dev/)
- [Firebase Docs](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Express Docs](https://expressjs.com/)

### Tools
- [Firebase Console](https://console.firebase.google.com/)
- [Vercel Dashboard](https://vercel.com/dashboard)
- [Render Dashboard](https://dashboard.render.com/)

### Design Resources
- [React Icons](https://react-icons.github.io/react-icons/)
- [Heroicons](https://heroicons.com/)
- [Tailwind UI](https://tailwindui.com/)

---

## 🎯 Development Workflow

1. **Setup**
   ```bash
   git clone <repo>
   npm run install:all
   ```

2. **Configure**
   - Copy `.env.example` files
   - Add Firebase credentials
   - Deploy Firestore rules

3. **Develop**
   ```bash
   npm run dev
   ```

4. **Test**
   - Register new user
   - Add transactions
   - Test filters
   - Try dark mode

5. **Build**
   ```bash
   cd client
   npm run build
   ```

6. **Deploy**
   ```bash
   firebase deploy --only hosting
   ```

---

## 📝 Git Commit Conventions

```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
refactor: Refactor code
test: Add tests
chore: Update dependencies
```

---

## 🚀 Deployment Platforms

### Frontend Options
- Firebase Hosting (Recommended)
- Vercel
- Netlify
- GitHub Pages

### Backend Options
- Render (Recommended)
- Railway
- Heroku
- Firebase Cloud Functions

---

## 💡 Tips & Best Practices

### Development
- Use React DevTools for debugging
- Check browser console for errors
- Monitor Network tab for API calls
- Use Firebase Emulator for local testing

### Performance
- Minimize re-renders with proper keys
- Use React.memo for expensive components
- Implement pagination for large datasets
- Optimize images and assets

### Security
- Never commit `.env` files
- Rotate API keys regularly
- Use HTTPS in production
- Keep dependencies updated

---

## 📞 Support

- 📖 Check [README.md](README.md)
- 🚀 Review [SETUP.md](SETUP.md)
- 🌐 See [DEPLOYMENT.md](DEPLOYMENT.md)
- 📋 Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

---

**Last Updated**: January 21, 2026

*Keep this guide handy for quick reference during development!*
