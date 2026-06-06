# Firebase Error Fix - Invalid API Key

## The Error
```
FirebaseError: Firebase: Error (auth/invalid-api-key)
```

## What This Means
Your Firebase project's API key is either:
1. ❌ Invalid or expired
2. ❌ Domain not whitelisted
3. ❌ Firebase project is disabled
4. ❌ Environment variables not loading

---

## Quick Fix (Try This First)

### Step 1: Clear Browser Cache
1. Open your browser DevTools (F12)
2. Go to Application tab
3. Clear Local Storage, Session Storage, Cookies
4. Hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)

### Step 2: Restart Development Server
1. Stop your dev server (Ctrl + C)
2. Run: `npm run dev`
3. Wait for it to start completely
4. Open http://localhost:9002 in fresh browser tab

---

## If Still Not Working - Verify Firebase Configuration

### Step 1: Check if Environment Variables Are Loading
1. Open browser DevTools (F12)
2. Go to Console tab
3. Paste this and press Enter:
```javascript
console.log('API Key:', process.env.NEXT_PUBLIC_FIREBASE_API_KEY)
console.log('Auth Domain:', process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN)
console.log('Project ID:', process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID)
```

4. You should see your Firebase config values

**If you see `undefined`:**
- Your `.env` file is not being read
- Restart your dev server: `npm run dev`

---

### Step 2: Verify Firebase Project (Firebase Console)

1. Go to: https://console.firebase.google.com
2. Select your project: **studio-988488765-bf722**
3. Check **Project Settings** (gear icon → Project Settings):
   - [ ] Project is **not disabled**
   - [ ] API keys are created
   - [ ] Web SDK is enabled

4. Go to **Authentication**:
   - [ ] Click "Get Started" if not set up
   - [ ] Enable **Email/Password** provider
   - [ ] Enable **Google** provider (for Google sign-in)

5. Go to **Firestore Database** (if using):
   - [ ] Database exists and is running
   - [ ] Not in disabled state

---

### Step 3: Check API Key Restrictions

1. Go to Firebase Console → **Project Settings**
2. Click **API keys** tab
3. Click on your Web API key
4. Scroll to **Application restrictions**

**For Local Development** (localhost):
```
Application restriction: HTTP referrers (web apps)
Add:
- localhost
- 127.0.0.1
- http://localhost:*
- http://127.0.0.1:*
```

**For Production** (your deployed domains):
```
Application restriction: HTTP referrers (web apps)
Add:
- https://shree-astro.vercel.app
- https://your-domain.com
```

---

### Step 4: Regenerate API Key (If Needed)

If the current key is corrupted:

1. Go to Firebase Console → **Project Settings** → **API keys**
2. Find your Web key (should start with `AIzaSy...`)
3. Click it and check **API restrictions**
4. Make sure these APIs are **enabled**:
   - Cloud Firestore API
   - Authentication API
   - Cloud Storage API
5. If restricted, click **Unrestrict** (for testing) or add your domains

---

## Complete Fix - Replace Firebase Config

If still not working, update your `.env` file:

### Step 1: Get Your Current Firebase Config
1. Go to: https://console.firebase.google.com
2. Select your project
3. Click "Project Settings" (gear icon)
4. Scroll to "Your apps" section
5. Find your Web app (should show `studio-988488765-bf722`)
6. Click the `</>` icon to see config
7. Copy the entire `firebaseConfig` object

### Step 2: Update `.env` File

Replace the Firebase section in `.env` with your config:

```dotenv
NEXT_PUBLIC_FIREBASE_API_KEY="YOUR_API_KEY"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID"
NEXT_PUBLIC_FIREBASE_APP_ID="YOUR_APP_ID"
```

### Step 3: Restart Dev Server
```bash
npm run dev
```

---

## Firebase Setup (Complete Setup)

If you don't have Firebase project setup:

### Create Firebase Project
1. Go to: https://console.firebase.google.com
2. Click "Create a project"
3. Name: `Shree Astro`
4. Finish

### Create Web App
1. In Firebase Console, click `</>`
2. Name: `Shree Astro Web`
3. Click "Register app"
4. Copy the config
5. Paste in your `.env` file

### Enable Authentication
1. Go to **Authentication**
2. Click "Get Started"
3. Enable:
   - [ ] Email/Password
   - [ ] Google (for social login)

### Enable Firestore (Optional)
1. Go to **Firestore Database**
2. Click "Create database"
3. Choose location (India recommended)
4. Start in test mode (for development)

---

## Environment Variables Reference

Your `.env` file should look like this:

```dotenv
# Firebase Config (from Firebase Console)
NEXT_PUBLIC_FIREBASE_API_KEY="AIzaSyBRncxshEcIqCedyvU4e_aNPWX_MGBX9Fc"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="studio-988488765-bf722.firebaseapp.com"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="studio-988488765-bf722"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="studio-988488765-bf722.firebasestorage.app"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="862778477004"
NEXT_PUBLIC_FIREBASE_APP_ID="1:862778477004:web:a1554cbe9cb694186ab569"

# API URLs (for backend communication)
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_FRONTEND_URL=http://localhost:9002
```

---

## Testing Firebase Connection

### Test 1: Check Environment Variables
Open DevTools Console and run:
```javascript
console.log(process.env.NEXT_PUBLIC_FIREBASE_API_KEY)
```
Should show: `AIzaSy...` (not undefined)

### Test 2: Check Firebase Initialization
Open DevTools Console and run:
```javascript
console.log(firebase)  // should be defined
```

### Test 3: Try Authentication
1. Go to your app
2. Try to sign up
3. Check DevTools → Console for errors
4. Go to Firebase Console → Authentication → Users
5. Your new user should appear there

---

## Troubleshooting Steps

### Issue: "CORS error" 
This is different from API key error. Check your backend is running and CORS is enabled.

### Issue: "auth/missing-app-id"
Environment variables not loading. Restart dev server:
```bash
npm run dev
```

### Issue: "auth/project-deleted"
Your Firebase project might be disabled. Go to Firebase Console → Settings → Check project status

### Issue: "auth/user-disabled"
Your user is disabled in Firebase. Go to Firebase Console → Authentication → Users → Re-enable user

---

## For Production Deployment

When you deploy to Vercel:

1. Go to Vercel Dashboard → Project Settings → Environment Variables
2. Add all Firebase variables:
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
   NEXT_PUBLIC_FIREBASE_PROJECT_ID
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
   NEXT_PUBLIC_FIREBASE_APP_ID
   ```

3. Also add your domain to Firebase API key restrictions (step 4 above)

---

## Summary of Common Fixes

| Error | Fix |
|-------|-----|
| auth/invalid-api-key | Check `.env` file, restart dev server, verify API key in Firebase Console |
| auth/missing-app-id | Environment variables not loading, restart dev server |
| CORS error | Check backend is running at localhost:5000 |
| Cannot sign up | Check Firebase Authentication is enabled |
| User not found in Firebase | Check Firebase Console → Authentication tab |
| Blank white page | Check browser console for errors (F12) |

---

## Need Help?

1. Check Firebase Console → Project Settings → Copy exact config
2. Update `.env` with exact values
3. Restart dev server: `npm run dev`
4. Hard refresh browser: `Ctrl+Shift+R`
5. Check browser console (F12) for exact error message

If still stuck, take a screenshot of:
- Firebase Console project settings
- Your `.env` file (hide sensitive values)
- Browser console error (F12)
