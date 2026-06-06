# Complete Deployment Guide - Shree Astro

## 🎯 Overview
- **Frontend**: Vercel (already deployed ✅)
- **Backend**: Deploy to Railway.app
- **Database**: MongoDB Atlas (cloud)

---

## STEP 1: Set Up MongoDB Atlas (Cloud Database)

### 1.1 Create MongoDB Atlas Account
1. Go to: https://www.mongodb.com/cloud/atlas
2. Click "Sign Up" and create an account
3. Create a new project called "Shree Astro"

### 1.2 Create a Cluster
1. Click "Create a Cluster"
2. Choose "Free" tier (M0)
3. Select region closest to you
4. Click "Create Cluster" (wait 3-5 minutes)

### 1.3 Set Up Database User
1. Go to "Database Access"
2. Click "Add New Database User"
3. Create username: `shreeastro_user`
4. Create password: `[save this securely]`
5. Click "Add User"

### 1.4 Allow Network Access
1. Go to "Network Access"
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Confirm

### 1.5 Get Connection String
1. Go to "Clusters" → Your cluster
2. Click "Connect"
3. Choose "Drivers" → "Node.js"
4. Copy the connection string
5. Replace `<password>` with your password from Step 1.3
6. Example: `mongodb+srv://shreeastro_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/shree_astro_db?retryWrites=true&w=majority`

---

## STEP 2: Deploy Backend to Railway.app

### 2.1 Prepare Backend for Deployment
Update your `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://shreeastro_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/shree_astro_db?retryWrites=true&w=majority
JWT_SECRET=shreeastro_secret_key
EMAIL_USER=devanshi2025.dhabalia@gmail.com
EMAIL_PASS=gpunndvvtgkuufmr
MAHARAJ_EMAIL=devanshi2025.dhabalia@gmail.com
FRONTEND_URL=https://shree-astro.vercel.app
```

### 2.2 Create Railway Account
1. Go to: https://railway.app
2. Sign up with GitHub (easiest)
3. Link your GitHub account

### 2.3 Deploy to Railway
1. Go to: https://railway.app/dashboard
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Choose your repository: `Shree_Astro`
5. Railway will auto-detect the backend

### 2.4 Configure Environment Variables on Railway
1. In Railway Dashboard, click your project
2. Click "Variables"
3. Add all variables from `server/.env`:
   ```
   PORT=5000
   MONGO_URI=mongodb+srv://shreeastro_user:PASSWORD@cluster0.xxxxx.mongodb.net/shree_astro_db?retryWrites=true&w=majority
   JWT_SECRET=shreeastro_secret_key
   EMAIL_USER=devanshi2025.dhabalia@gmail.com
   EMAIL_PASS=gpunndvvtgkuufmr
   MAHARAJ_EMAIL=devanshi2025.dhabalia@gmail.com
   FRONTEND_URL=https://shree-astro.vercel.app
   ```

### 2.5 Get Your Backend URL
1. In Railway Dashboard, click "Deployments"
2. Click your deployment
3. You'll see a URL like: `https://shree-astro-production-xxxx.railway.app`
4. **Save this URL** - you'll need it for Step 3

---

## STEP 3: Connect Frontend to Live Backend

### 3.1 Update Vercel Environment Variables
1. Go to: https://vercel.com/dashboard
2. Click your `shree-astro` project
3. Settings → Environment Variables
4. Update `NEXT_PUBLIC_API_URL`:
   ```
   NEXT_PUBLIC_API_URL=https://shree-astro-production-xxxx.railway.app
   ```
   (Replace with your actual Railway backend URL from Step 2.5)

### 3.2 Redeploy Frontend
1. Go to Vercel → Deployments
2. Find the latest deployment
3. Click the 3 dots → "Redeploy"
4. Wait for it to finish (1-2 minutes)

---

## 🎉 You're Live!

Your application is now live:
- **Frontend**: https://shree-astro.vercel.app
- **Backend**: https://shree-astro-production-xxxx.railway.app
- **Database**: MongoDB Atlas (cloud)

---

## Testing Your Live Application

1. Go to: https://shree-astro.vercel.app
2. Try signing up
3. Try booking an appointment
4. Check email notifications

---

## Troubleshooting

### Backend shows error on Railway
- Check "Logs" in Railway Dashboard
- Make sure all environment variables are set
- Verify MongoDB Atlas connection string is correct

### Frontend shows "Cannot connect to API"
- Check that `NEXT_PUBLIC_API_URL` is set correctly in Vercel
- Make sure Railway backend is running (check Railway Logs)
- Verify MongoDB Atlas is accessible

### MongoDB Connection Issues
- Check IP whitelist in MongoDB Atlas (should be 0.0.0.0/0)
- Verify username and password are correct
- Check database name matches

---

## Alternative Deployment Options

If you prefer other services:

### Backend Alternatives:
- **Render.com** (similar to Railway, easy setup)
- **Heroku** (popular, has free tier limitations)
- **Fly.io** (good performance)

### Database Alternatives:
- **MongoDB Atlas** (recommended, free tier available)
- **Firebase Firestore** (if switching from SQL)

---

## Quick Reference Checklist

- [ ] MongoDB Atlas account created
- [ ] Database cluster set up (free M0)
- [ ] Database user created
- [ ] Network access configured (0.0.0.0/0)
- [ ] Connection string copied
- [ ] server/.env updated with MongoDB Atlas URI
- [ ] Railway account created
- [ ] Backend deployed to Railway
- [ ] Backend URL obtained from Railway
- [ ] Vercel environment variables updated with backend URL
- [ ] Frontend redeployed on Vercel
- [ ] Application tested at https://shree-astro.vercel.app

---

## Support

If you get stuck at any step, common issues:
1. MongoDB connection string incorrect → Double-check password
2. Backend won't deploy → Check server has package.json at root
3. Frontend still shows error → Verify Vercel redeployment completed
