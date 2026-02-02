const sqlite3 = require('sqlite3').verbose();
const path = require('path');

class Database {
  constructor() {
    this.db = new sqlite3.Database(path.join(__dirname, 'reports.db'), (err) => {
      if (err) {
        console.error('Error opening database:', err);
      } else {
        console.log('Connected to SQLite database');
        this.initialize();
      }
    });
  }

  initialize() {
    this.db.serialize(() => {
      // Reports table
      this.db.run(`
        CREATE TABLE IF NOT EXISTS reports (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          team TEXT,
          buildVersion TEXT,
          environment TEXT,
          reportDate TEXT,
          reportTitle TEXT,
          summary TEXT,
          config TEXT,
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Test cases table
      this.db.run(`
        CREATE TABLE IF NOT EXISTS test_cases (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          reportId INTEGER,
          testCaseId TEXT,
          title TEXT,
          status TEXT,
          machine TEXT,
          browser TEXT,
          remarks TEXT,
          FOREIGN KEY (reportId) REFERENCES reports(id) ON DELETE CASCADE
        )
      `);

      // Bugs table
      this.db.run(`
        CREATE TABLE IF NOT EXISTS bugs (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          reportId INTEGER,
          bugId TEXT,
          summary TEXT,
          priority TEXT,
          status TEXT,
          reporter TEXT,
          dateLogged TEXT,
          FOREIGN KEY (reportId) REFERENCES reports(id) ON DELETE CASCADE
        )
      `);
    });
  }

  // Reports
  createReport(data) {
    return new Promise((resolve, reject) => {
      const sql = `
        INSERT INTO reports (team, buildVersion, environment, reportDate, reportTitle, summary, config)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
      this.db.run(sql, [
        data.team,
        data.buildVersion,
        data.environment,
        data.reportDate,
        data.reportTitle,
        data.summary,
        data.config
      ], function(err) {
        if (err) reject(err);
        else resolve(this.lastID);
      });
    });
  }

  getAllReports() {
    return new Promise((resolve, reject) => {
      this.db.all('SELECT * FROM reports ORDER BY reportDate DESC, createdAt DESC', [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  getReport(id) {
    return new Promise((resolve, reject) => {
      this.db.get('SELECT * FROM reports WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  deleteReport(id) {
    return new Promise((resolve, reject) => {
      this.db.run('DELETE FROM reports WHERE id = ?', [id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  // Test Cases
  addTestCase(reportId, testCase) {
    return new Promise((resolve, reject) => {
      const sql = `
        INSERT INTO test_cases (reportId, testCaseId, title, status, machine, browser, remarks)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
      this.db.run(sql, [
        reportId,
        testCase.TestCaseID || testCase.testCaseID,
        testCase.Title || testCase.title,
        testCase.Status || testCase.status,
        testCase.Machine || testCase.machine,
        testCase.Browser || testCase.browser,
        testCase.Remarks || testCase.remarks || ''
      ], function(err) {
        if (err) reject(err);
        else resolve(this.lastID);
      });
    });
  }

  getTestCases(reportId) {
    return new Promise((resolve, reject) => {
      this.db.all('SELECT * FROM test_cases WHERE reportId = ?', [reportId], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  // Bugs
  addBug(reportId, bug) {
    return new Promise((resolve, reject) => {
      const sql = `
        INSERT INTO bugs (reportId, bugId, summary, priority, status, reporter, dateLogged)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
      this.db.run(sql, [
        reportId,
        bug.BugID || bug.bugId,
        bug.Summary || bug.summary,
        bug.Priority || bug.priority || 'Medium',
        bug.Status || bug.status,
        bug.Reporter || bug.reporter,
        bug.DateLogged || bug.dateLogged
      ], function(err) {
        if (err) reject(err);
        else resolve(this.lastID);
      });
    });
  }

  getBugs(reportId) {
    return new Promise((resolve, reject) => {
      this.db.all('SELECT * FROM bugs WHERE reportId = ?', [reportId], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  getAllBugs() {
    return new Promise((resolve, reject) => {
      this.db.all(`
        SELECT b.*, r.team, r.reportDate 
        FROM bugs b 
        JOIN reports r ON b.reportId = r.id 
        ORDER BY b.dateLogged DESC
      `, [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  // Trend data
  getTrendData(days) {
    return new Promise((resolve, reject) => {
      const sql = `
        SELECT reportDate, summary 
        FROM reports 
        WHERE reportDate >= date('now', '-${days} days')
        ORDER BY reportDate ASC
      `;
      this.db.all(sql, [], (err, rows) => {
        if (err) reject(err);
        else {
          const trendData = rows.map(row => ({
            date: row.reportDate,
            ...JSON.parse(row.summary)
          }));
          resolve(trendData);
        }
      });
    });
  }

  close() {
    this.db.close();
  }
}

module.exports = Database;

