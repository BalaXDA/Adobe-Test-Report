import React, { useState, useMemo } from 'react';
import './ReportHistory.css';

function ReportHistory({ reports, onViewReport, onDeleteReport }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTeam, setFilterTeam] = useState('All');

  const uniqueTeams = useMemo(() => {
    return ['All', ...new Set(reports.map(r => r.team).filter(Boolean))];
  }, [reports]);

  const filteredReports = useMemo(() => {
    return reports.filter(report => {
      const matchesTeam = filterTeam === 'All' || report.team === filterTeam;
      const matchesSearch = !searchTerm ||
        report.reportTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.buildVersion?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.team?.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesTeam && matchesSearch;
    });
  }, [reports, filterTeam, searchTerm]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getSummaryStats = (summaryJson) => {
    try {
      const summary = JSON.parse(summaryJson);
      return summary;
    } catch {
      return null;
    }
  };

  return (
    <div className="report-history-container">
      <h2 className="section-title">📁 Report History</h2>

      <div className="card history-card">
        <div className="history-filters">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search reports..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={filterTeam}
            onChange={(e) => setFilterTeam(e.target.value)}
            className="filter-select"
          >
            {uniqueTeams.map(team => (
              <option key={team} value={team}>
                {team === 'All' ? 'All Teams' : team}
              </option>
            ))}
          </select>

          <div className="report-count">
            {filteredReports.length} Report{filteredReports.length !== 1 ? 's' : ''}
          </div>
        </div>

        <div className="reports-grid">
          {filteredReports.length > 0 ? (
            filteredReports.map((report) => {
              const summary = getSummaryStats(report.summary);
              const passRate = summary 
                ? ((summary.passed / summary.total) * 100).toFixed(1)
                : 0;

              return (
                <div key={report.id} className="report-card">
                  <div className="report-header">
                    <div className="report-title-section">
                      <h3 className="report-card-title">{report.reportTitle}</h3>
                      <span className="team-badge">{report.team}</span>
                    </div>
                    <div className="report-actions">
                      <button
                        className="btn btn-view"
                        onClick={() => onViewReport(report.id)}
                        title="View Report"
                      >
                        👁️ View
                      </button>
                      <button
                        className="btn btn-delete"
                        onClick={() => onDeleteReport(report.id)}
                        title="Delete Report"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>

                  <div className="report-meta">
                    <div className="meta-item">
                      <span className="meta-label">📅 Date:</span>
                      <span className="meta-value">{formatDate(report.reportDate)}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">🔧 Build:</span>
                      <span className="meta-value">{report.buildVersion || 'N/A'}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">🌍 Environment:</span>
                      <span className="meta-value">{report.environment}</span>
                    </div>
                  </div>

                  {summary && (
                    <div className="report-summary">
                      <div className="pass-rate">
                        <div className="pass-rate-label">Pass Rate</div>
                        <div className="pass-rate-value" style={{
                          color: passRate >= 90 ? '#48bb78' : passRate >= 70 ? '#ed8936' : '#f56565'
                        }}>
                          {passRate}%
                        </div>
                      </div>

                      <div className="mini-stats">
                        <div className="mini-stat">
                          <span className="mini-stat-label">Total</span>
                          <span className="mini-stat-value">{summary.total}</span>
                        </div>
                        <div className="mini-stat passed">
                          <span className="mini-stat-label">Passed</span>
                          <span className="mini-stat-value">{summary.passed}</span>
                        </div>
                        <div className="mini-stat failed">
                          <span className="mini-stat-label">Failed</span>
                          <span className="mini-stat-value">{summary.failed}</span>
                        </div>
                        <div className="mini-stat blocked">
                          <span className="mini-stat-label">Blocked</span>
                          <span className="mini-stat-value">{summary.blocked}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="no-reports">
              <div className="no-reports-icon">📭</div>
              <div className="no-reports-text">
                {reports.length === 0 
                  ? 'No reports available yet. Create your first report!'
                  : 'No reports match your search criteria.'
                }
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ReportHistory;

