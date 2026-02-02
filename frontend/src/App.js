import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import Header from './components/Header';
import UploadSection from './components/UploadSection';
import ReportOverview from './components/ReportOverview';
import TestCaseTable from './components/TestCaseTable';
import BugTracker from './components/BugTracker';
import ConfigSummary from './components/ConfigSummary';
import ReportHistory from './components/ReportHistory';
import API_BASE_URL from './api/config';

function App() {
  const [currentReport, setCurrentReport] = useState(null);
  const [testCases, setTestCases] = useState([]);
  const [bugs, setBugs] = useState([]);
  const [allBugs, setAllBugs] = useState([]);
  const [trendData, setTrendData] = useState([]);
  const [reports, setReports] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState('All');
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    fetchReports();
    fetchAllBugs();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/reports`);
      if (response.data.success) {
        setReports(response.data.reports);
      }
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const fetchAllBugs = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/bugs/all`);
      if (response.data.success) {
        setAllBugs(response.data.bugs);
      }
    } catch (error) {
      console.error('Error fetching bugs:', error);
    }
  };

  const fetchTrendData = async (days = 30) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/reports/trend/${days}`);
      if (response.data.success) {
        setTrendData(response.data.trendData);
      }
    } catch (error) {
      console.error('Error fetching trend data:', error);
    }
  };

  const handleReportUploaded = async (reportData) => {
    // Fetch the full report data
    const response = await axios.get(`${API_BASE_URL}/api/reports/${reportData.reportId}`);
    if (response.data.success) {
      setCurrentReport(response.data.report);
      setTestCases(response.data.testCases);
      setBugs(response.data.bugs);
      fetchTrendData();
      fetchReports();
      fetchAllBugs();
    }
  };

  const handleViewReport = async (reportId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/reports/${reportId}`);
      if (response.data.success) {
        setCurrentReport(response.data.report);
        setTestCases(response.data.testCases);
        setBugs(response.data.bugs);
        fetchTrendData();
        setShowHistory(false);
      }
    } catch (error) {
      console.error('Error viewing report:', error);
    }
  };

  const handleDeleteReport = async (reportId) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      try {
        await axios.delete(`${API_BASE_URL}/api/reports/${reportId}`);
        fetchReports();
        if (currentReport && currentReport.id === reportId) {
          setCurrentReport(null);
          setTestCases([]);
          setBugs([]);
        }
      } catch (error) {
        console.error('Error deleting report:', error);
      }
    }
  };

  return (
    <div className="App">
      <Header 
        selectedTeam={selectedTeam}
        onTeamChange={setSelectedTeam}
        onShowHistory={() => setShowHistory(!showHistory)}
        showHistory={showHistory}
      />
      
      <main className="container">
        {showHistory ? (
          <ReportHistory 
            reports={reports}
            onViewReport={handleViewReport}
            onDeleteReport={handleDeleteReport}
          />
        ) : (
          <>
            <UploadSection 
              onReportUploaded={handleReportUploaded}
              selectedTeam={selectedTeam}
            />
            
            {currentReport && (
              <>
                <ReportOverview 
                  report={currentReport}
                  trendData={trendData}
                  testCases={testCases}
                  bugs={bugs}
                />
                
                <TestCaseTable testCases={testCases} />
                
                <BugTracker bugs={allBugs} />
                
                <ConfigSummary config={currentReport.config} />
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;

