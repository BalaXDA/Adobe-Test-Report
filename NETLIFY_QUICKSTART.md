# Netlify Deployment Quick Start

**5-minute guide to deploy your Adobe Testing Report Portal to Netlify**

---

## Prerequisites

- [x] Repository pushed to GitHub/GitLab/Bitbucket
- [x] Netlify account (free tier: [signup here](https://app.netlify.com/signup))
- [x] Backend deployed and URL ready (see options below)

---

## Step 1: Deploy Backend (5-10 minutes)

### Option A: Railway (Recommended - Easiest)

1. Go to [Railway.app](https://railway.app/) and sign in with GitHub
2. Click **New Project** → **Deploy from GitHub repo**
3. Select your repository
4. **Important Settings:**
   - Root Directory: `backend`
   - Start Command: `node server.js`
5. Click **Deploy**
6. Copy the generated URL (e.g., `https://your-app.railway.app`)

### Option B: Render

1. Go to [Render.com](https://render.com/) and sign in
2. **New** → **Web Service**
3. Connect repository
4. **Settings:**
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `node server.js`
5. Click **Create Web Service**
6. Copy the URL (e.g., `https://your-app.onrender.com`)

**✅ Backend URL Ready!** → Note this URL for Step 2

---

## Step 2: Deploy Frontend to Netlify (5 minutes)

### 2.1 Connect Repository

1. Login to [Netlify](https://app.netlify.com/)
2. Click **Add new site** → **Import an existing project**
3. Choose your Git provider (GitHub/GitLab/Bitbucket)
4. Select your repository
5. Click on the repository to configure

### 2.2 Build Settings

Netlify auto-detects settings from `netlify.toml`, but verify:

- **Build command:** `npm run build` *(or leave empty)*
- **Publish directory:** `frontend/build` *(or leave empty)*
- **Node version:** 18

### 2.3 Environment Variables (CRITICAL!)

Before deploying, set the backend URL:

1. Expand **Advanced settings**
2. Click **New variable**
3. Add:
   ```
   Key:   REACT_APP_API_BASE_URL
   Value: https://your-backend-url-from-step1.com
   ```
   ⚠️ **Important:** Use YOUR actual backend URL from Step 1, NO trailing slash!

### 2.4 Deploy

1. Click **Deploy site**
2. Wait 2-3 minutes for build to complete
3. Netlify will provide a URL like: `https://random-name-123.netlify.app`

**✅ Deployed!** → Click the URL to open your app

---

## Step 3: Test (2 minutes)

### 3.1 Basic Test
- [ ] Site loads without errors
- [ ] UI looks correct

### 3.2 Functionality Test
- [ ] Select a team from dropdown
- [ ] Upload a test report (use sample data from `sample-data/` folder)
- [ ] View the generated report
- [ ] Check "Report History"

### 3.3 Browser Console Check
1. Press `F12` (Developer Tools)
2. Go to **Console** tab
3. Look for errors:
   - ✅ No errors = Success!
   - ❌ CORS errors = See Fix #1 below
   - ❌ Network errors = See Fix #2 below

---

## Common Fixes

### Fix #1: CORS Errors

**Symptom:** "CORS policy: No 'Access-Control-Allow-Origin' header"

**Solution:** Update your backend's `server.js`:

```javascript
// Find the line: app.use(cors());
// Replace with:

app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://your-netlify-site.netlify.app'  // Your actual Netlify URL
  ]
}));
```

Redeploy your backend on Railway/Render.

### Fix #2: Cannot Connect to Backend

**Symptom:** "Failed to fetch" or "Network error"

**Solution:** 
1. Go to Netlify dashboard
2. **Site settings** → **Environment variables**
3. Check `REACT_APP_API_BASE_URL` is set correctly
4. If missing or wrong, add/update it
5. Go to **Deploys** tab → **Trigger deploy** → **Clear cache and deploy**

### Fix #3: 404 on Page Refresh

**Symptom:** Clicking links works, but refreshing the page shows 404

**Solution:** Verify `netlify.toml` file exists in your repository root (it should already be there).

---

## Verify Environment Variable

To check if the environment variable is working:

1. Go to Netlify **Deploys** tab
2. Click on the latest deploy
3. Click **Deploy log**
4. Search for `REACT_APP_API_BASE_URL`
5. You should see: `REACT_APP_API_BASE_URL: "https://your-backend-url.com"`

---

## Optional: Custom Domain

1. In Netlify dashboard, go to **Domain settings**
2. Click **Add custom domain**
3. Enter your domain (e.g., `reports.yourcompany.com`)
4. Follow DNS configuration instructions
5. HTTPS is automatically enabled via Let's Encrypt

---

## Local Development Still Works!

After deployment, local development continues to work:

```bash
# Start local dev environment
npm run dev

# Frontend: http://localhost:3000
# Backend: http://localhost:5000
```

Local development automatically uses `http://localhost:5000` as the API URL.

---

## Environment Variable Setup for Local Dev

For local development, create the environment file:

```bash
# Copy the example file
cp frontend/.env.example frontend/.env

# The file contains:
# REACT_APP_API_BASE_URL=http://localhost:5000
```

This step is optional - the app defaults to `localhost:5000` if not set.

---

## Summary Checklist

- [ ] Backend deployed (Railway/Render) ✅
- [ ] Backend URL copied ✅
- [ ] Repository connected to Netlify ✅
- [ ] Environment variable `REACT_APP_API_BASE_URL` set in Netlify ✅
- [ ] Deployed on Netlify ✅
- [ ] Site loads and works ✅
- [ ] Can upload and view reports ✅
- [ ] No console errors ✅

---

## URLs Reference

After deployment, you'll have:

| Service | URL | Purpose |
|---------|-----|---------|
| Backend | `https://your-app.railway.app` | API server |
| Frontend | `https://your-site.netlify.app` | Web interface |
| Local Dev | `http://localhost:3000` | Development |

---

## Need More Help?

- **Detailed Guide:** See `DEPLOYMENT_GUIDE.md`
- **Full Checklist:** See `NETLIFY_DEPLOYMENT_CHECKLIST.md`
- **Changes Made:** See `NETLIFY_CHANGES_SUMMARY.md`
- **General Docs:** See `README.md`

---

## Support

If you encounter issues:

1. Check browser console for errors (F12)
2. Check Netlify deploy logs
3. Check backend logs (Railway/Render dashboard)
4. Verify environment variables are set
5. See troubleshooting sections in `DEPLOYMENT_GUIDE.md`

---

## Continuous Deployment (Automatic Updates)

Good news! Both Netlify and Railway/Render automatically redeploy when you push to your repository.

**To update your app:**
```bash
git add .
git commit -m "Update feature"
git push
```

Both frontend and backend will automatically redeploy! 🎉

---

**🎉 Congratulations!** Your Adobe Testing Report Portal is now live on Netlify!

---

**Quick Start Complete** ✅  
**Total Time:** ~10-15 minutes  
**Next:** Share the URL with your team and start uploading reports!
