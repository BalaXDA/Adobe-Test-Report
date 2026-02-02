# 🚀 QUICK START - Adobe Testing Report Portal

## ⚡ 3-Step Setup (Windows)

```bash
# 1. Install dependencies
install.bat

# 2. Start the application
start.bat

# 3. Open browser
http://localhost:3000
```

## ⚡ 3-Step Setup (Mac/Linux)

```bash
# 1. Make scripts executable
chmod +x install.sh start.sh

# 2. Install dependencies
./install.sh

# 3. Start the application
./start.sh

# 4. Open browser
http://localhost:3000
```

## 📤 First Report (2 minutes)

1. **Open the portal**: `http://localhost:3000`

2. **Fill the form**:
   - Title: "Daily Test Report - My Team"
   - Build: "1.0.0"
   - Environment: "Production"
   - Date: (auto-filled)

3. **Upload sample files** (from `sample-data/` folder):
   - Test Results: `Testcase_Results.csv`
   - Bugs: `New_Bugs.csv`
   - Config: `Config.json`

4. **Click**: "📊 Generate Report"

5. **Done!** View your report with:
   - Summary cards
   - Test case table
   - Bug tracker
   - Configuration details

## 📊 What You Get

✅ **25 sample test cases** (Pass, Fail, Blocked, N/A, Untested)  
✅ **8 sample bugs** (with priorities and status)  
✅ **Configuration details** (Machines, Browsers, OS)  
✅ **Interactive filtering** (Status, Machine, Browser)  
✅ **Search functionality** (across all fields)  
✅ **Export options** (PDF & HTML)  
✅ **Report history** (view and manage past reports)

## 🎯 Common Actions

### Create New Report
Header → Select Team → Fill Form → Upload Files → Generate

### View History
Header → Click "📁 Report History"

### Export Report
Scroll to Report Overview → "📄 Export PDF" or "🌐 Export HTML"

### Filter Test Cases
Test Case Table → Use dropdown filters or search bar

### View Critical Bugs
Bug Tracker section → Red highlighted rows are critical/high priority

## 📁 File Structure

```
Your Project/
├── backend/           # API server
├── frontend/          # React app
├── sample-data/       # Sample CSV/JSON files
├── install.bat/sh     # Quick install
├── start.bat/sh       # Quick start
└── README.md          # Full documentation
```

## 🔧 Troubleshooting

**Port in use?**
```bash
# Kill process on port 5000 (backend)
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -ti:5000 | xargs kill -9
```

**Module not found?**
```bash
cd backend && npm install
cd ../frontend && npm install
```

**Database error?**
```bash
# Delete and restart
rm backend/reports.db
npm run server
```

## 📚 Learn More

- **Full Guide**: `README.md`
- **Setup Details**: `SETUP_GUIDE.md`
- **Feature List**: `FEATURES.md`

## 🆘 Need Help?

1. Check `SETUP_GUIDE.md` for detailed setup
2. Check `README.md` for feature documentation
3. Check sample files in `sample-data/` folder

## 🎉 You're Ready!

Start testing and generating reports!

**Time to first report: ~5 minutes**

---

### Quick Commands Reference

```bash
# Install everything
npm run install-all

# Start development
npm run dev

# Start backend only
npm run server

# Start frontend only
npm run client
```

### URLs

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health: http://localhost:5000/api/reports

---

**Happy Testing! 🧪✨**

