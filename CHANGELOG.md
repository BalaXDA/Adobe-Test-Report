# Changelog - Testing Report Portal Updates

## Version 2.0 - November 2025

### Major Changes

#### 1. Removed Remarks Column
- **Removed** the `Remarks` column from test case CSV format
- Updated sample CSV file (`Testcase_Results.csv`) to exclude Remarks
- Modified `TestCaseTable.js` to remove Remarks column display
- Updated search functionality to exclude Remarks field

**Migration Required:** If you have existing CSV files with a Remarks column, simply remove that column before uploading.

#### 2. Testing Mode Configuration
- **Added** `TestingMode` field to `Config.json`
- Supports two modes: `"System"` or `"Browser"`
- System mode focuses on machine configuration testing
- Browser mode focuses on cross-browser testing

**New Config.json Structure:**
```json
{
  "TestingMode": "System",
  "Machines": ["Win", "Win ARM", "Mac", "Mac ARM"],
  "OS": [...],
  "Browsers": [...]
}
```

#### 3. Test Execution Matrix
- **Added** visual Test Execution Matrix in Configuration Summary
- Displays all machines where tests were executed
- Shows machine icons (🖥️ for Windows, 🍎 for Mac)
- Provides quick overview of test coverage across platforms

#### 4. Machine-Grouped Test Results
- **Redesigned** test case display to group by machine configuration
- Results now organized as:
  - **Win** (Windows x64)
  - **Win ARM** (Windows ARM)
  - **Mac** (macOS Intel)
  - **Mac ARM** (macOS Apple Silicon)

#### 5. Expandable Machine Sections
- **Added** collapsible machine headers
- Click machine header to expand/collapse test cases
- Each header shows:
  - Machine name with icon
  - Total test count
  - Quick statistics (passed, failed, blocked counts)
  - Status badges with color coding

#### 6. Expand/Collapse All Feature
- **Added** "Expand All" / "Collapse All" button
- Quickly view all test cases or collapse for overview
- Located in the filter section

### UI Improvements

#### Configuration Summary
- Added **Testing Mode Banner** showing current testing mode
- Added **Test Execution Matrix** section with visual machine grid
- Updated auto-generated summary to include testing mode
- Improved visual hierarchy with better colors and spacing

#### Test Case Table
- Removed Machine column from individual tables (now shown in group header)
- Cleaner table with fewer columns (Test Case ID, Title, Browser, Status)
- Better mobile responsiveness
- Enhanced hover effects on machine headers

### Files Modified

#### Frontend Components
- `frontend/src/components/TestCaseTable.js` - Complete redesign with grouping
- `frontend/src/components/TestCaseTable.css` - Added machine group styles
- `frontend/src/components/ConfigSummary.js` - Added testing mode and matrix display

#### Sample Data
- `sample-data/Testcase_Results.csv` - Removed Remarks column
- `sample-data/Config.json` - Added TestingMode field

#### Documentation
- `README.md` - Updated with new features and format
- `SAMPLE_FORMAT.md` - New comprehensive format guide
- `CHANGELOG.md` - This file

### Backend Changes

#### Database
- Database schema remains unchanged (remarks column still exists but stores empty values)
- Backward compatible with existing data

#### API
- No API changes required
- Automatic handling of new Config.json format

### Migration Guide

#### For Existing Users

1. **Update CSV Files**
   - Remove the `Remarks` column from your CSV files
   - Keep all other columns: TestCaseID, Title, Status, Machine, Browser

2. **Update Config Files**
   - Add `"TestingMode": "System"` to your Config.json
   - Reorder fields: TestingMode, Machines, OS, Browsers

3. **Example Migration**

**Old Testcase_Results.csv:**
```csv
TestCaseID,Title,Status,Machine,Browser,Remarks
TC001,Login test,Pass,Win,Chrome,Working fine
```

**New Testcase_Results.csv:**
```csv
TestCaseID,Title,Status,Machine,Browser
TC001,Login test,Pass,Win,Chrome
```

**Old Config.json:**
```json
{
  "Machines": ["Win", "Mac"],
  "Browsers": ["Chrome", "Safari"],
  "OS": ["Windows 11", "macOS"],
  "Devices": ["Desktop", "Laptop"]
}
```

**New Config.json:**
```json
{
  "TestingMode": "System",
  "Machines": ["Win", "Mac"],
  "OS": ["Windows 11", "macOS"],
  "Browsers": ["Chrome", "Safari"]
}
```

### Benefits

1. **Cleaner Data Format** - Removed unused Remarks column
2. **Better Organization** - Machine-grouped view provides clearer overview
3. **Quick Insights** - See pass/fail stats per machine at a glance
4. **Improved UX** - Expandable sections reduce visual clutter
5. **Clear Configuration** - Test execution matrix shows coverage
6. **Flexible Testing Modes** - Support for system vs browser testing

### Breaking Changes

⚠️ **Important:** The Remarks column is no longer supported. If your workflow depends on remarks, you'll need to find an alternative way to track this information.

### Future Enhancements

- Support for custom machine configurations
- Browser-mode optimized views
- Machine comparison reports
- Export improvements for machine-grouped data

### Support

For questions or issues with the new format:
1. See `SAMPLE_FORMAT.md` for detailed format specifications
2. Check sample files in `sample-data/` directory
3. Contact your testing team lead

---

**Last Updated:** November 5, 2025






