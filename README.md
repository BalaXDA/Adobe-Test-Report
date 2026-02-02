# Adobe Testing Report Portal

A comprehensive web portal for automatically generating Daily Adobe Testing Reports for multiple testing teams. Upload test results, bugs, and configuration data to generate beautiful, interactive reports with charts, statistics, and export capabilities.

![Portal Demo](https://via.placeholder.com/800x400/667eea/ffffff?text=Adobe+Testing+Report+Portal)

## 🌟 Features

### 📊 Report Overview
- **Report Title & Build Info**: Customizable titles with build version, environment, and date
- **Summary Cards**: Visual cards showing total, passed, failed, blocked, N/A, and untested test cases
- **30-Day Trend Charts**: Interactive line charts showing testing trends over the last 30 days
- **Export Options**: Download reports as PDF or HTML

### 📤 Upload Section
- **Test Results**: Upload CSV/XLSX files with test case data
- **Bug Reports**: Upload CSV/XLSX files with Jira bug information
- **Configuration**: Upload JSON/CSV files with testing environment details
- **Auto-Processing**: Automatic data parsing and summary generation

### 📝 Detailed Test Case Results
- **Machine-Grouped View**: Test results organized by machine configuration (Win, Win ARM, Mac, Mac ARM)
- **Expandable Sections**: Click machine headers to expand/collapse test case details
- **Quick Statistics**: See pass/fail counts for each machine at a glance
- **Advanced Filtering**: Filter by status, platform, and browser
- **Search Functionality**: Quick search across all test case fields
- **Status Badges**: Color-coded status indicators

### 🐛 Jira Bug Tracker
- **Bug Overview**: View all bugs across all reports
- **Priority Highlighting**: Critical and high-priority bugs highlighted with animation
- **Filter Options**: Filter by status and priority
- **Search**: Search across bug IDs, summaries, and reporters
- **Historical Data**: Maintains bug history across multiple report uploads

### ⚙️ Configuration Summary
- **Testing Mode Display**: Shows whether testing is System-based or Browser-based
- **Test Execution Matrix**: Visual grid showing all machines where tests were executed
- **Platform Details**: Visual display of tested machines and OS versions
- **Browser Coverage**: List of browsers used in testing
- **Auto Summary**: Automatically generated configuration summary text

### 📁 Report History
- **Historical Reports**: Browse all previously uploaded reports
- **Team Filtering**: Filter reports by team
- **Quick Stats**: View pass rates and test counts at a glance
- **Report Management**: View or delete historical reports

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download this repository**

2. **Install all dependencies:**
```bash
npm run install-all
```

This will install dependencies for the root project, backend, and frontend.

### Running the Application

#### Option 1: Run Both Frontend and Backend Together

```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend React app on `http://localhost:3000`

#### Option 2: Run Separately

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

### Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## 📂 Project Structure

```
adobe-testing-report-portal/
├── backend/
│   ├── server.js           # Express server
│   ├── database.js         # SQLite database handler
│   ├── package.json        # Backend dependencies
│   └── reports.db          # SQLite database (auto-created)
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Header.js
│   │   │   ├── UploadSection.js
│   │   │   ├── ReportOverview.js
│   │   │   ├── TestCaseTable.js
│   │   │   ├── BugTracker.js
│   │   │   ├── ConfigSummary.js
│   │   │   └── ReportHistory.js
│   │   ├── App.js          # Main app component
│   │   ├── App.css         # Main styles
│   │   └── index.js        # Entry point
│   └── package.json        # Frontend dependencies
│
├── sample-data/            # Sample CSV/JSON files
│   ├── Testcase_Results.csv
│   ├── New_Bugs.csv
│   └── Config.json
│
├── package.json            # Root package.json
└── README.md              # This file
```

## 📋 Sample Data Files

For detailed format specifications, see [SAMPLE_FORMAT.md](SAMPLE_FORMAT.md)

### Test Results CSV Format

```csv
TestCaseID,Title,Status,Machine,Browser
TC001,Login with valid user,Pass,Win,Chrome
TC002,Upload image,Fail,Mac ARM,Edge
TC003,Verify settings,N/A,Win ARM,Firefox
```

**Required Columns:**
- `TestCaseID`: Unique test case identifier
- `Title`: Test case description
- `Status`: Test result (Pass, Fail, Blocked, N/A, Untested)
- `Machine`: Machine configuration (Win, Win ARM, Mac, Mac ARM)
- `Browser`: Browser used for testing

**Note:** The `Remarks` column has been removed from the format.

**Supported Status Values:**
- Pass
- Fail
- Blocked
- N/A
- Untested

### Bugs CSV Format

```csv
BugID,Summary,Priority,Status,Reporter,DateLogged
CAI-123,Crash during upload,High,Open,Aditi,03-Nov-2025
CAI-124,UI layout issue,Medium,In Progress,Rajesh,02-Nov-2025
```

**Priority Levels:**
- Critical
- High
- Medium
- Low

**Bug Status Values:**
- Open
- In Progress
- Resolved
- Closed

### Configuration JSON Format

```json
{
  "TestingMode": "System",
  "Machines": ["Win", "Win ARM", "Mac", "Mac ARM"],
  "OS": ["Windows 11 x64", "Windows 11 ARM", "macOS Sonoma 14.5", "macOS Sequoia 15.0"],
  "Browsers": ["Chrome", "Edge", "Firefox", "Safari"]
}
```

**Fields:**
- `TestingMode`: Either "System" or "Browser" (determines result grouping)
- `Machines`: Array of machine configurations
- `OS`: Operating system versions for each machine
- `Browsers`: Browsers used during testing

## 🎯 Usage Guide

### Creating a New Report

1. **Select Your Team** from the header dropdown (e.g., Photoshop Express, CAI)

2. **Fill in Report Details:**
   - Report Title (optional - auto-generated if empty)
   - Build Version (e.g., 10.5.2)
   - Environment (Production, Staging, Development, QA)
   - Report Date (defaults to today)

3. **Upload Files:**
   - **Test Results** (required): CSV or XLSX file with test case data
   - **Bugs** (optional): CSV or XLSX file with bug information
   - **Configuration** (optional): JSON or CSV file with environment details

4. **Generate Report:** Click "📊 Generate Report" button

5. **View Results:** The portal will automatically:
   - Parse uploaded files
   - Calculate statistics
   - Generate test execution matrix
   - Group results by machine configuration
   - Generate visualizations
   - Display detailed tables with expandable sections
   - Create auto-summary text

### Viewing Historical Reports

1. Click "📁 Report History" in the header
2. Use filters to find specific reports
3. Click "👁️ View" to see a report
4. Click "🗑️" to delete a report

### Exporting Reports

- **PDF Export**: Click "📄 Export PDF" to download a PDF version
- **HTML Export**: Click "🌐 Export HTML" to download an HTML file

## 🛠️ Technology Stack

### Backend
- **Express.js**: Web server framework
- **SQLite3**: Database for storing reports
- **Multer**: File upload handling
- **XLSX**: Excel file parsing
- **PapaParse**: CSV file parsing

### Frontend
- **React**: UI framework
- **Chart.js**: Data visualization
- **React-ChartJS-2**: React wrapper for Chart.js
- **jsPDF**: PDF generation
- **html2canvas**: HTML to canvas conversion
- **Axios**: HTTP client

## 📊 API Endpoints

### POST `/api/upload-report`
Upload a new report with test results, bugs, and configuration.

### GET `/api/reports`
Get all reports.

### GET `/api/reports/:id`
Get a specific report with test cases and bugs.

### GET `/api/bugs/all`
Get all bugs across all reports.

### GET `/api/reports/trend/:days`
Get trend data for the last N days.

### DELETE `/api/reports/:id`
Delete a specific report.

## 🎨 Customization

### Adding New Teams
Edit the `teams` array in `frontend/src/components/Header.js`:

```javascript
const teams = ['All', 'Photoshop Express', 'CAI', 'CC Your Work', 'Your Team'];
```

### Changing Color Scheme
Modify the gradient colors in component CSS files:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Adding New Status Types
Update the status badge logic in components to handle new status values.

## 🔒 Data Storage

- Reports are stored in SQLite database (`backend/reports.db`)
- Uploaded files are temporarily stored in `backend/uploads/`
- Database includes tables for: reports, test_cases, bugs
- All report data is automatically linked and can be queried

## 🐛 Troubleshooting

### Port Already in Use
If port 5000 or 3000 is already in use, you can change the ports:
- Backend: Modify `PORT` in `backend/server.js`
- Frontend: Create a `.env` file with `PORT=3001` in the frontend directory

### Database Errors
If you encounter database errors, delete `backend/reports.db` and restart the server. The database will be recreated automatically.

### File Upload Issues
- Ensure files are in correct format (CSV/XLSX/JSON)
- Check that column headers match the expected format
- Maximum file size is limited by multer configuration

## 🚀 Future Enhancements

- [ ] User authentication and authorization
- [ ] Email notifications for report generation
- [ ] Advanced analytics and insights
- [ ] Integration with Jira API for live bug data
- [ ] Custom report templates
- [ ] Scheduled automated report generation
- [ ] Team-based access control
- [ ] Dashboard with KPI metrics
- [ ] Comparison between multiple reports
- [ ] Excel export functionality

## 📝 License

This project is available for use by Adobe testing teams.

## 👥 Support

For questions or issues, contact your testing team lead or IT support.

## 🙏 Acknowledgments

Built with ❤️ for Adobe testing teams to streamline daily reporting and improve testing visibility.

---

**Happy Testing! 🧪✨**

