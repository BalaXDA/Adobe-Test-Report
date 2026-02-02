# Deployment Guide - Adobe Testing Report Portal

This guide provides step-by-step instructions for deploying the frontend to Netlify and the backend to a hosting service.

## Architecture Overview

- **Frontend:** React SPA (deployed on Netlify)
- **Backend:** Express.js + SQLite API server (deployed separately)
- **Communication:** Frontend connects to backend via environment-configured API URL

## Prerequisites

- [ ] Git repository (GitHub, GitLab, or Bitbucket)
- [ ] Netlify account (free tier works)
- [ ] Backend hosting account (Railway, Render, or other)
- [ ] Node.js v14+ installed locally for testing

---

## Part 1: Backend Deployment

Deploy the backend first to get the API URL for the frontend configuration.

### Option A: Deploy to Railway (Recommended)

1. **Sign up/Login to Railway:**
   - Visit [Railway.app](https://railway.app/)
   - Sign in with GitHub

2. **Create New Project:**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure Service:**
   - Railway will auto-detect Node.js
   - Go to Service settings
   - Set **Root Directory:** `backend`
   - Set **Start Command:** `node server.js`
   - Set **Build Command:** `npm install`

4. **Configure Environment:**
   - Add environment variable: `PORT` = `5000` (or leave empty, Railway auto-assigns)
   - Railway will generate a URL like: `https://your-app.railway.app`

5. **Deploy:**
   - Click "Deploy"
   - Wait for deployment to complete
   - Note the generated URL

6. **Verify Backend:**
   - Visit `https://your-app.railway.app/api/reports`
   - You should see a JSON response (empty array if no reports yet)

### Option B: Deploy to Render

1. **Sign up/Login to Render:**
   - Visit [Render.com](https://render.com/)
   - Sign in with GitHub

2. **Create Web Service:**
   - Click "New +" → "Web Service"
   - Connect your repository
   - Name your service

3. **Configure Build Settings:**
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Environment:** Node

4. **Set Environment Variables:**
   - Add `PORT` if needed (Render provides one automatically)

5. **Deploy:**
   - Click "Create Web Service"
   - Render will provide a URL like: `https://your-app.onrender.com`

6. **Verify Backend:**
   - Visit `https://your-app.onrender.com/api/reports`
   - Should return JSON response

### Option C: Traditional VPS (AWS EC2, DigitalOcean, etc.)

1. **Setup Server:**
   ```bash
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Install PM2 for process management
   sudo npm install -g pm2
   ```

2. **Clone and Setup:**
   ```bash
   git clone <your-repo-url>
   cd adobe-testing-report-portal/backend
   npm install
   ```

3. **Start with PM2:**
   ```bash
   pm2 start server.js --name adobe-report-backend
   pm2 save
   pm2 startup
   ```

4. **Configure Nginx (recommended):**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

5. **Enable SSL with Let's Encrypt:**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

## Part 2: Frontend Deployment to Netlify

### Step 1: Prepare Repository

Ensure your repository has the following files (already created):
- `netlify.toml` (at root)
- `frontend/.env.example`
- `frontend/src/api/config.js`

### Step 2: Connect to Netlify

1. **Login to Netlify:**
   - Visit [Netlify.com](https://www.netlify.com/)
   - Sign in with GitHub

2. **Create New Site:**
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub
   - Select your repository

### Step 3: Configure Build Settings

Netlify should auto-detect the settings from `netlify.toml`, but verify:

- **Base directory:** (leave empty)
- **Build command:** `npm run build` (or leave empty, uses netlify.toml)
- **Publish directory:** `frontend/build` (or leave empty, uses netlify.toml)
- **Node version:** 18

### Step 4: Set Environment Variables

**CRITICAL:** Before deploying, set the backend URL:

1. In Netlify dashboard, go to: **Site settings → Environment variables**
2. Click **Add a variable**
3. Add:
   - **Key:** `REACT_APP_API_BASE_URL`
   - **Value:** `https://your-backend-url.com` (from Part 1)
   - **Important:** No trailing slash!

Example:
```
REACT_APP_API_BASE_URL=https://your-app.railway.app
```

### Step 5: Deploy

1. Click **Deploy site**
2. Netlify will:
   - Install dependencies
   - Build the React app
   - Deploy to CDN
3. Wait 2-3 minutes for deployment
4. Netlify will provide a URL like: `https://random-name-123.netlify.app`

### Step 6: Configure Custom Domain (Optional)

1. Go to **Domain settings**
2. Click **Add custom domain**
3. Follow instructions to:
   - Add domain
   - Configure DNS settings
   - Enable HTTPS (automatic with Let's Encrypt)

### Step 7: Verify Deployment

1. Visit your Netlify URL
2. Open browser DevTools → Network tab
3. Try uploading a test report
4. Verify API calls are going to your backend URL
5. Check for any CORS or connection errors

---

## Part 3: Configure Backend CORS

If you see CORS errors after deployment, update your backend:

### Update backend/server.js:

```javascript
// Replace the existing cors() line with:
app.use(cors({
  origin: [
    'http://localhost:3000',  // Local development
    'https://your-netlify-site.netlify.app',  // Your Netlify URL
    'https://your-custom-domain.com'  // Your custom domain if any
  ],
  credentials: true
}));
```

**OR** for development/testing (less secure):

```javascript
app.use(cors({
  origin: '*'  // Allows all origins
}));
```

After updating, redeploy your backend.

---

## Part 4: Continuous Deployment

### Automatic Deployments

Both Netlify and Railway/Render support automatic deployments:

**Netlify (Frontend):**
- Automatically deploys when you push to your main branch
- Deploys pull requests to preview URLs
- Configure in: **Site settings → Build & deploy**

**Railway/Render (Backend):**
- Automatically redeploys on git push
- Configure auto-deploy in service settings

### Manual Deployment

**Netlify:**
- Go to **Deploys** tab
- Click **Trigger deploy** → **Deploy site**

**Railway:**
- Go to your service
- Click **Deploy** in the top right

---

## Environment Variables Summary

### Frontend (.env or Netlify Environment Variables)

```bash
# Required
REACT_APP_API_BASE_URL=https://your-backend-url.com

# Optional (if you want to change React dev port)
PORT=3000
```

### Backend (Railway/Render Environment Variables)

```bash
# Usually auto-assigned by hosting provider
PORT=5000

# Optional: Add any custom backend variables here
```

---

## Testing Checklist

After deployment, test the following:

### Frontend Tests
- [ ] Site loads without errors
- [ ] UI renders correctly
- [ ] Team selector works
- [ ] All buttons and navigation work

### Backend Connection Tests
- [ ] Upload test report (CSV files)
- [ ] View uploaded report
- [ ] View report history
- [ ] Delete report
- [ ] View bugs tracker
- [ ] Export PDF/HTML

### Cross-Browser Tests
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Performance Tests
- [ ] Page load speed (<3 seconds)
- [ ] API response time (<2 seconds)
- [ ] File upload works for large files

---

## Troubleshooting

### Frontend Issues

**Problem:** "Cannot connect to backend"
- Check `REACT_APP_API_BASE_URL` is set correctly in Netlify
- Verify backend URL is accessible
- Check browser console for exact error

**Problem:** Environment variable not working
- Ensure variable starts with `REACT_APP_`
- Redeploy after changing environment variables
- Check Netlify deploy logs for the variable

**Problem:** 404 on page refresh
- Verify `netlify.toml` has the redirect rule
- Check **Redirects** in Netlify settings

### Backend Issues

**Problem:** "Application error" or 503
- Check backend logs in Railway/Render dashboard
- Verify `node server.js` starts without errors locally
- Check `PORT` environment variable

**Problem:** Database errors
- Ensure `backend/uploads/` directory is writable
- For Railway: Add persistent volume if needed
- For Render: Use PostgreSQL instead of SQLite for production

**Problem:** CORS errors
- Update CORS configuration with your frontend URL
- Ensure backend allows your Netlify domain
- Check for typos in domain names

### Common Mistakes

1. ❌ Trailing slash in API URL: `https://api.com/` → ✅ `https://api.com`
2. ❌ Wrong protocol: `http://` instead of `https://`
3. ❌ Environment variable doesn't start with `REACT_APP_`
4. ❌ Forgot to redeploy after changing environment variables
5. ❌ Backend CORS not configured for frontend domain

---

## Rollback Procedure

### Netlify (Frontend)
1. Go to **Deploys** tab
2. Find a previous working deployment
3. Click **⋯** → **Publish deploy**

### Railway (Backend)
1. Go to **Deployments** tab
2. Find previous deployment
3. Click **⋯** → **Redeploy**

### Render (Backend)
1. Go to **Events** tab
2. Find previous successful deploy
3. Click **Rollback**

---

## Monitoring and Maintenance

### Recommended Monitoring
- Netlify: Built-in analytics (available in dashboard)
- Backend: Use Railway/Render logs
- Uptime monitoring: UptimeRobot or Pingdom

### Regular Maintenance
- Monitor database size (SQLite has limits)
- Clear old reports periodically
- Update dependencies monthly: `npm update`
- Monitor disk usage on backend server

### Backup Strategy
- **Database:** Regularly backup `backend/reports.db`
- **Code:** Keep Git repository up to date
- **Uploads:** Backup `backend/uploads/` directory

---

## Support

For deployment issues:
1. Check deployment logs in hosting dashboard
2. Review this guide's troubleshooting section
3. Check backend and frontend logs
4. Verify all environment variables are set correctly

---

## Quick Reference

### Netlify Dashboard URLs
- Site settings: `https://app.netlify.com/sites/YOUR-SITE/settings`
- Environment variables: `https://app.netlify.com/sites/YOUR-SITE/settings/env`
- Deploys: `https://app.netlify.com/sites/YOUR-SITE/deploys`

### Important Files
- Frontend API config: `frontend/src/api/config.js`
- Netlify config: `netlify.toml`
- Backend server: `backend/server.js`
- Environment example: `frontend/.env.example`

### Key Commands
```bash
# Local development
npm run dev

# Build frontend locally
npm run build

# Install all dependencies
npm run install-all

# Test backend only
npm run server

# Test frontend only
npm run client
```

---

**Last Updated:** February 2, 2026
