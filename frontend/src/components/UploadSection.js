import React, { useState } from 'react';
import axios from 'axios';
import './UploadSection.css';
import API_BASE_URL from '../api/config';

function UploadSection({ onReportUploaded, selectedTeam }) {
  const [formData, setFormData] = useState({
    reportTitle: '',
    buildVersion: '',
    environment: 'Production',
    reportDate: new Date().toISOString().split('T')[0]
  });
  
  const [files, setFiles] = useState({
    testResults: null,
    bugs: null,
    config: null
  });
  
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    setFiles({
      ...files,
      [e.target.name]: e.target.files[0]
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!files.testResults) {
      setMessage({ type: 'error', text: 'Please upload test results file' });
      return;
    }

    setUploading(true);
    setMessage({ type: '', text: '' });

    try {
      const uploadData = new FormData();
      uploadData.append('team', selectedTeam !== 'All' ? selectedTeam : 'General');
      uploadData.append('reportTitle', formData.reportTitle || `Daily Test Pass Report - ${formData.reportDate}`);
      uploadData.append('buildVersion', formData.buildVersion);
      uploadData.append('environment', formData.environment);
      uploadData.append('reportDate', formData.reportDate);
      
      if (files.testResults) uploadData.append('testResults', files.testResults);
      if (files.bugs) uploadData.append('bugs', files.bugs);
      if (files.config) uploadData.append('config', files.config);

      const response = await axios.post(`${API_BASE_URL}/api/upload-report`, uploadData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.data.success) {
        setMessage({ type: 'success', text: 'Report uploaded successfully!' });
        onReportUploaded(response.data);
        
        // Reset form
        setFiles({ testResults: null, bugs: null, config: null });
        // Reset file inputs
        e.target.reset();
      }
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.error || 'Error uploading report' });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="card upload-section">
      <h2 className="card-title">
        <span>📤</span> Upload Report Data
      </h2>
      
      <form onSubmit={handleSubmit} className="upload-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="reportTitle">Report Title</label>
            <input
              type="text"
              id="reportTitle"
              name="reportTitle"
              value={formData.reportTitle}
              onChange={handleInputChange}
              placeholder="e.g., Daily Test Pass Report - Photoshop Express"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="buildVersion">Build Version</label>
            <input
              type="text"
              id="buildVersion"
              name="buildVersion"
              value={formData.buildVersion}
              onChange={handleInputChange}
              placeholder="e.g., 10.5.2"
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="environment">Environment</label>
            <select
              id="environment"
              name="environment"
              value={formData.environment}
              onChange={handleInputChange}
            >
              <option value="Production">Production</option>
              <option value="Staging">Staging</option>
              <option value="Development">Development</option>
              <option value="QA">QA</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="reportDate">Report Date</label>
            <input
              type="date"
              id="reportDate"
              name="reportDate"
              value={formData.reportDate}
              onChange={handleInputChange}
            />
          </div>
        </div>
        
        <div className="file-uploads">
          <div className="file-upload-group">
            <label htmlFor="testResults" className="required">
              Test Results (CSV/XLSX) *
            </label>
            <input
              type="file"
              id="testResults"
              name="testResults"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileChange}
              required
            />
            {files.testResults && <span className="file-name">✓ {files.testResults.name}</span>}
          </div>
          
          <div className="file-upload-group">
            <label htmlFor="bugs">Bugs (CSV/XLSX)</label>
            <input
              type="file"
              id="bugs"
              name="bugs"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileChange}
            />
            {files.bugs && <span className="file-name">✓ {files.bugs.name}</span>}
          </div>
          
          <div className="file-upload-group">
            <label htmlFor="config">Configuration (JSON/CSV)</label>
            <input
              type="file"
              id="config"
              name="config"
              accept=".json,.csv"
              onChange={handleFileChange}
            />
            {files.config && <span className="file-name">✓ {files.config.name}</span>}
          </div>
        </div>
        
        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}
        
        <button type="submit" className="btn btn-primary btn-upload" disabled={uploading}>
          {uploading ? '⏳ Uploading...' : '📊 Generate Report'}
        </button>
      </form>
    </div>
  );
}

export default UploadSection;

