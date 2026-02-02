# Sample Data Format Guide

## Overview
This document describes the required format for uploading test reports to the Trae Testing Report Dashboard.

## Testing Modes

The system supports different testing modes specified in the `Config.json` file:
- **System Testing**: Testing across different machine configurations (Win, Win ARM, Mac, Mac ARM)
- **Browser Testing**: Testing across different browsers

## Required Files

### 1. Config.json
Defines the test configuration and execution matrix.

**Format:**
```json
{
  "TestingMode": "System",
  "Machines": [
    "Win",
    "Win ARM",
    "Mac",
    "Mac ARM"
  ],
  "OS": [
    "Windows 11 x64",
    "Windows 11 ARM",
    "macOS Sonoma 14.5",
    "macOS Sequoia 15.0"
  ],
  "Browsers": [
    "Chrome",
    "Edge",
    "Firefox",
    "Safari"
  ]
}
```

**Fields:**
- `TestingMode`: Either "System" or "Browser" - determines how results are organized
- `Machines`: Array of machine configurations (Win, Win ARM, Mac, Mac ARM)
- `OS`: Array of operating system versions
- `Browsers`: Array of browsers used in testing

### 2. Testcase_Results.csv
Contains detailed test case execution results.

**Format:**
```csv
TestCaseID,Title,Status,Machine,Browser
TC001,Login with valid credentials,Pass,Win,Chrome
TC002,Upload image file,Fail,Mac ARM,Edge
TC003,Verify settings page,Pass,Win ARM,Firefox
```

**Columns:**
- `TestCaseID`: Unique identifier for the test case
- `Title`: Descriptive title of the test case
- `Status`: Test result status (Pass, Fail, Blocked, N/A, Untested)
- `Machine`: Machine configuration (Win, Win ARM, Mac, Mac ARM)
- `Browser`: Browser used for testing

**Valid Status Values:**
- `Pass`: Test executed successfully
- `Fail`: Test failed
- `Blocked`: Test blocked by external factor
- `N/A`: Test not applicable
- `Untested`: Test not yet executed

**Note:** The `Remarks` column has been removed. Machine and Browser columns are mandatory.

### 3. New_Bugs.csv
Contains information about newly discovered bugs.

**Format:**
```csv
BugID,Summary,Priority,Status,Reporter,DateLogged
BUG001,Login page crashes on submit,Critical,Open,John Doe,2024-01-15
BUG002,Upload button misaligned,Low,In Progress,Jane Smith,2024-01-16
```

**Columns:**
- `BugID`: Unique bug identifier
- `Summary`: Brief description of the bug
- `Priority`: Bug priority (Low, Medium, High, Critical)
- `Status`: Current bug status (Open, In Progress, Resolved, Closed)
- `Reporter`: Name of person who reported the bug
- `DateLogged`: Date when bug was logged (YYYY-MM-DD format)

## Machine Configuration Matrix

The report will automatically generate a **Test Execution Matrix** showing all machines where tests were executed:

```
🎯 Test Execution Matrix
┌─────────────┬─────────────┬─────────────┬─────────────┐
│     Win     │  Win ARM    │     Mac     │  Mac ARM    │
├─────────────┼─────────────┼─────────────┼─────────────┤
│   🖥️        │    🖥️       │    🍎       │    🍎       │
└─────────────┴─────────────┴─────────────┴─────────────┘
```

## Report Display

### Machine-Based Grouping
Test results are grouped by machine configuration:

**Win** (10 tests)
- ✅ 7 passed
- ❌ 2 failed
- 🚫 1 blocked

Then below each machine header, individual test cases are displayed:

| Test Case ID | Title | Browser | Status |
|--------------|-------|---------|--------|
| TC001 | Login with valid credentials | Chrome | Pass |
| TC005 | Export to PDF | Chrome | Blocked |
| TC008 | Undo/Redo functionality | Firefox | Pass |

### Result Order
Results are displayed in this order:
1. **Win** (Windows x64)
2. **Win ARM** (Windows ARM)
3. **Mac** (macOS Intel)
4. **Mac ARM** (macOS Apple Silicon)

## Example Upload Workflow

1. Prepare your three files:
   - `Config.json` - Test configuration
   - `Testcase_Results.csv` - Test results
   - `New_Bugs.csv` - Bug list

2. Fill in report metadata:
   - Team Name
   - Build Version
   - Environment
   - Report Date
   - Report Title

3. Upload files through the dashboard

4. Review the generated report with:
   - Configuration summary with testing mode
   - Test execution matrix
   - Machine-grouped test results
   - Bug tracking section
   - Trend analysis

## Migration from Old Format

If you have old CSV files with a `Remarks` column:

**Old Format (deprecated):**
```csv
TestCaseID,Title,Status,Machine,Browser,Remarks
TC001,Login test,Pass,Win,Chrome,Working fine
```

**New Format:**
```csv
TestCaseID,Title,Status,Machine,Browser
TC001,Login test,Pass,Win,Chrome
```

Simply remove the `Remarks` column and its data.

## Best Practices

1. **Consistent Machine Names**: Use exactly "Win", "Win ARM", "Mac", "Mac ARM"
2. **Status Consistency**: Use standard status values (Pass, Fail, Blocked, N/A, Untested)
3. **Complete Data**: Ensure all required columns are filled
4. **Date Format**: Use YYYY-MM-DD format for dates
5. **CSV Encoding**: Save CSV files in UTF-8 encoding

## Troubleshooting

**Issue**: Test cases not appearing in report
- **Solution**: Check that CSV column headers match exactly (case-sensitive)

**Issue**: Machine grouping not working
- **Solution**: Ensure machine names match exactly: Win, Win ARM, Mac, Mac ARM

**Issue**: Matrix not showing all machines
- **Solution**: Verify Config.json Machines array includes all tested machines

## Sample Files Location

Sample files are available in the `sample-data/` directory:
- `Config.json`
- `Testcase_Results.csv`
- `New_Bugs.csv`






