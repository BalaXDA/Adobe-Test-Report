const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const XLSX = require('xlsx');
const Papa = require('papaparse');
const bodyParser = require('body-parser');
const Database = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// Initialize database
const db = new Database();

// Parse CSV or XLSX file
function parseFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  
  if (ext === '.csv') {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const result = Papa.parse(fileContent, { header: true, skipEmptyLines: true });
    return result.data;
  } else if (ext === '.xlsx' || ext === '.xls') {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(worksheet);
  } else if (ext === '.json') {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(fileContent);
  }
  
  throw new Error('Unsupported file format');
}

// API Routes

// Upload and process report data
app.post('/api/upload-report', upload.fields([
  { name: 'testResults', maxCount: 1 },
  { name: 'bugs', maxCount: 1 },
  { name: 'config', maxCount: 1 }
]), async (req, res) => {
  try {
    const { team, buildVersion, environment, reportDate, reportTitle } = req.body;
    
    // Parse uploaded files
    let testCases = [];
    let bugs = [];
    let config = {};
    
    if (req.files['testResults']) {
      testCases = parseFile(req.files['testResults'][0].path);
    }
    
    if (req.files['bugs']) {
      bugs = parseFile(req.files['bugs'][0].path);
    }
    
    if (req.files['config']) {
      config = parseFile(req.files['config'][0].path);
    }
    
    // Calculate summary statistics
    const summary = {
      total: testCases.length,
      passed: testCases.filter(tc => tc.Status?.toLowerCase() === 'pass').length,
      failed: testCases.filter(tc => tc.Status?.toLowerCase() === 'fail').length,
      na: testCases.filter(tc => tc.Status?.toLowerCase() === 'n/a').length,
      untested: testCases.filter(tc => tc.Status?.toLowerCase() === 'untested').length,
      blocked: testCases.filter(tc => tc.Status?.toLowerCase() === 'blocked').length
    };
    
    // Save report to database
    const reportId = await db.createReport({
      team: team || 'General',
      buildVersion: buildVersion || 'N/A',
      environment: environment || 'Production',
      reportDate: reportDate || new Date().toISOString().split('T')[0],
      reportTitle: reportTitle || `Daily Test Pass Report - ${new Date().toLocaleDateString()}`,
      summary: JSON.stringify(summary),
      config: JSON.stringify(config)
    });
    
    // Save test cases
    for (const tc of testCases) {
      await db.addTestCase(reportId, tc);
    }
    
    // Save bugs
    for (const bug of bugs) {
      await db.addBug(reportId, bug);
    }
    
    // Generate auto summary
    const autoSummary = generateAutoSummary(summary, config, team);
    
    res.json({
      success: true,
      reportId,
      summary,
      autoSummary,
      message: 'Report uploaded successfully'
    });
    
  } catch (error) {
    console.error('Error uploading report:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get all reports
app.get('/api/reports', async (req, res) => {
  try {
    const reports = await db.getAllReports();
    res.json({ success: true, reports });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get specific report
app.get('/api/reports/:id', async (req, res) => {
  try {
    const report = await db.getReport(req.params.id);
    const testCases = await db.getTestCases(req.params.id);
    const bugs = await db.getBugs(req.params.id);
    
    res.json({
      success: true,
      report: {
        ...report,
        summary: JSON.parse(report.summary),
        config: JSON.parse(report.config)
      },
      testCases,
      bugs
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get all bugs (across all reports)
app.get('/api/bugs/all', async (req, res) => {
  try {
    const bugs = await db.getAllBugs();
    res.json({ success: true, bugs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get 30-day trend data
app.get('/api/reports/trend/:days', async (req, res) => {
  try {
    const days = parseInt(req.params.days) || 30;
    const trendData = await db.getTrendData(days);
    res.json({ success: true, trendData });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete report
app.delete('/api/reports/:id', async (req, res) => {
  try {
    await db.deleteReport(req.params.id);
    res.json({ success: true, message: 'Report deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Helper function to generate auto summary
function generateAutoSummary(summary, config, team) {
  const machines = config.Machines || config.machines || [];
  const browsers = config.Browsers || config.browsers || [];
  
  return `Out of ${summary.total} test cases, ${summary.passed} passed, ${summary.failed} failed, ` +
         `${summary.blocked} were blocked, ${summary.na} were N/A, and ${summary.untested} were untested. ` +
         `The ${team || 'testing'} team tested on ${machines.length} configuration(s) ` +
         `using ${browsers.join(', ')}.`;
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

