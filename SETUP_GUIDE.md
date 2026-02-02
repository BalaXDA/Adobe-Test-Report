# 🚀 Quick Setup Guide - Adobe Testing Report Portal

## Step-by-Step Installation

### Step 1: Prerequisites Check ✅

Before starting, ensure you have:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

Check your versions:
```bash
node --version
npm --version
```

### Step 2: Install Dependencies 📦

Open a terminal in the project root directory and run:

```bash
npm run install-all
```

This single command installs all dependencies for:
- Root project
- Backend server
- Frontend React app

**Expected output:**
```
Installing root dependencies...
Installing backend dependencies...
Installing frontend dependencies...
✓ All dependencies installed successfully!
```

### Step 3: Start the Application 🎬

#### Option A: Run Everything Together (Recommended)

```bash
npm run dev
```

This starts both the backend and frontend simultaneously.

#### Option B: Run Separately

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

### Step 4: Access the Portal 🌐

Open your browser and go to:
```
http://localhost:3000
```

You should see the Adobe Testing Report Portal!

## First Time Usage 🎯

### 1. Upload Your First Report

1. Select a team from the header dropdown
2. Fill in report details:
   - Report Title: "Daily Test Pass Report - Photoshop Express - 03/11/2025"
   - Build Version: "10.5.2"
   - Environment: "Production"
   - Date: Today's date

3. Upload sample files (provided in `sample-data/` folder):
   - **Test Results**: `Testcase_Results.csv`
   - **Bugs**: `New_Bugs.csv`
   - **Config**: `Config.json`

4. Click "📊 Generate Report"

### 2. Explore the Report

Once generated, you'll see:
- 📊 **Summary cards** with test statistics
- 📈 **Trend chart** (will populate after multiple reports)
- 📝 **Detailed test case table** with filtering
- 🐛 **Bug tracker** with priority highlighting
- ⚙️ **Configuration summary**

### 3. Export Your Report

Click either:
- **📄 Export PDF** - Download as PDF
- **🌐 Export HTML** - Download as HTML file

### 4. View Report History

Click "📁 Report History" in the header to:
- Browse all previous reports
- Filter by team
- View or delete reports

## 📁 Using Sample Data

Sample data files are provided in the `sample-data/` directory:

1. **Testcase_Results.csv**
   - 25 sample test cases
   - Various statuses (Pass, Fail, Blocked, N/A, Untested)
   - Multiple platforms and browsers

2. **New_Bugs.csv**
   - 8 sample bugs
   - Different priorities (Critical, High, Medium, Low)
   - Various statuses (Open, In Progress, Resolved)

3. **Config.json**
   - Machine configurations
   - Browser list
   - OS details
   - Device types

## Creating Your Own Data Files 📝

### Test Results CSV Template

```csv
TestCaseID,Title,Status,Machine,Browser,Remarks
TC001,Login test,Pass,Win,Chrome,Working fine
TC002,Upload test,Fail,Mac,Safari,Error found
```

### Bugs CSV Template

```csv
BugID,Summary,Priority,Status,Reporter,DateLogged
BUG-001,Crash on login,High,Open,John Doe,03-Nov-2025
```

### Configuration JSON Template

```json
{
  "Machines": ["Win", "Mac"],
  "Browsers": ["Chrome", "Safari"],
  "OS": ["Windows 11", "macOS Sonoma"],
  "Devices": ["Desktop", "Mobile"]
}
```

## Common Issues & Solutions 🔧

### Issue: Port Already in Use

**Error:** `Port 5000 is already in use`

**Solution:** Kill the process using the port or change the port:

**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
lsof -ti:5000 | xargs kill -9
```

### Issue: Module Not Found

**Error:** `Cannot find module 'express'`

**Solution:** Reinstall dependencies:
```bash
cd backend
npm install
cd ../frontend
npm install
```

### Issue: Database Error

**Error:** `SQLITE_ERROR: no such table`

**Solution:** Delete the database and restart:
```bash
# Delete the database file
rm backend/reports.db

# Restart the server
npm run server
```

### Issue: CORS Error

**Error:** `Access-Control-Allow-Origin`

**Solution:** Ensure the backend is running on port 5000 and frontend on port 3000.

### Issue: File Upload Not Working

**Solution:**
1. Check file format (CSV, XLSX, or JSON)
2. Verify column headers match exactly
3. Ensure file size is reasonable (< 10MB)

## Testing the Installation ✅

### 1. Backend Test

Visit `http://localhost:5000/api/reports` in your browser.

**Expected:** JSON response with empty array `{"success":true,"reports":[]}`

### 2. Frontend Test

Visit `http://localhost:3000`

**Expected:** See the portal homepage with upload form

### 3. Upload Test

1. Use sample data files
2. Upload and generate a report
3. Verify all sections display correctly

## Production Deployment 🚀

### Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
NODE_ENV=production
```

### Build Frontend

```bash
cd frontend
npm run build
```

### Serve Production Build

```bash
# Install serve globally
npm install -g serve

# Serve the build
serve -s frontend/build -l 3000
```

## Performance Tips ⚡

1. **Large Files**: For files > 5MB, consider splitting data
2. **Old Reports**: Periodically clean up old reports from history
3. **Database**: Backup `reports.db` regularly
4. **Browser**: Use Chrome or Edge for best performance

## Backup & Restore 💾

### Backup Reports

Copy the database file:
```bash
cp backend/reports.db backend/reports.db.backup
```

### Restore Reports

```bash
cp backend/reports.db.backup backend/reports.db
```

## Security Notes 🔒

1. This is a local development setup
2. For production, add:
   - Authentication
   - Authorization
   - Input validation
   - Rate limiting
   - HTTPS

## Need Help? 💬

Check these resources:
1. Main `README.md` for detailed documentation
2. Sample data in `sample-data/` folder
3. Component files in `frontend/src/components/`
4. API endpoints in `backend/server.js`

## Next Steps 🎯

1. ✅ Install and run the portal
2. ✅ Upload sample data
3. ✅ Generate your first report
4. ✅ Explore all features
5. ✅ Customize for your team
6. ✅ Start using with real data

---

**Congratulations! You're all set up!** 🎉

Start generating reports and streamline your testing workflow!

