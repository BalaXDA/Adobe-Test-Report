import React, { useRef } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import html2canvas from 'html2canvas';
import './ReportOverview.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function ReportOverview({ report, trendData, testCases = [], bugs = [] }) {
  const reportRef = useRef(null);

  const summary = report.summary || {
    total: 0,
    passed: 0,
    failed: 0,
    na: 0,
    untested: 0,
    blocked: 0
  };

  const config = report.config || {};
  const machines = config.Machines || config.machines || [];
  const browsers = config.Browsers || config.browsers || [];
  const osDetails = config.OS || config.os || [];

  // Calculate percentages
  const getPercentage = (value) => {
    return summary.total > 0 ? ((value / summary.total) * 100).toFixed(1) : '0.0';
  };

  const passPercentage = getPercentage(summary.passed);

  // Bar chart data for status distribution
  const barChartData = {
    labels: ['Passed', 'Failed', 'Blocked', 'Untested', 'N/A'],
    datasets: [
      {
        label: 'Test Cases',
        data: [summary.passed, summary.failed, summary.blocked, summary.untested, summary.na],
        backgroundColor: [
          '#48bb78',
          '#f56565',
          '#ed8936',
          '#4299e1',
          '#a0aec0'
        ],
        borderWidth: 0
      }
    ]
  };

  const barChartOptions = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const value = context.parsed.x;
            const percentage = getPercentage(value);
            return `${value} tests (${percentage}%)`;
          }
        }
      }
    },
    scales: {
      x: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      y: {
        grid: {
          display: false
        }
      }
    }
  };

  const exportToPDF = async () => {
    try {
      const element = reportRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        logging: false,
        useCORS: true
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${report.reportTitle || 'report'}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  const exportToHTML = () => {
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${report.reportTitle}</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; padding: 40px; max-width: 1200px; margin: 0 auto; }
          h1 { color: #667eea; margin-bottom: 10px; }
          h2 { color: #2d3748; border-bottom: 3px solid #667eea; padding-bottom: 10px; margin-top: 30px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px; margin-bottom: 30px; }
          .info { margin: 20px 0; }
          .info p { margin: 8px 0; }
          .summary-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          .summary-table th, .summary-table td { border: 1px solid #e2e8f0; padding: 15px; text-align: center; }
          .summary-table th { background: #f7fafc; font-weight: bold; text-transform: uppercase; font-size: 12px; }
          .summary-table td { font-size: 18px; font-weight: 600; }
          .status-pass { color: #48bb78; }
          .status-fail { color: #f56565; }
          .status-blocked { color: #ed8936; }
          .status-untested { color: #4299e1; }
          .status-na { color: #a0aec0; }
          .config-section { background: #f7fafc; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .config-item { margin: 10px 0; }
          .summary-text { line-height: 1.8; font-size: 15px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${report.team || 'Content Authenticity Initiative'}</h1>
          <p>Daily Test Pass Report – VQE</p>
          <p><strong>Test Date:</strong> ${new Date(report.reportDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        
        <h2>Test Execution Summary</h2>
        <table class="summary-table">
          <thead>
            <tr>
              <th>Total Test Cases</th>
              <th>Passed</th>
              <th>Failed</th>
              <th>Blocked</th>
              <th>Untested</th>
              <th>N/A</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>${summary.total}</strong></td>
              <td class="status-pass">${summary.passed}</td>
              <td class="status-fail">${summary.failed}</td>
              <td class="status-blocked">${summary.blocked}</td>
              <td class="status-untested">${summary.untested}</td>
              <td class="status-na">${summary.na}</td>
            </tr>
            <tr>
              <td><strong>Percentages</strong></td>
              <td class="status-pass">${getPercentage(summary.passed)}%</td>
              <td class="status-fail">${getPercentage(summary.failed)}%</td>
              <td class="status-blocked">${getPercentage(summary.blocked)}%</td>
              <td class="status-untested">${getPercentage(summary.untested)}%</td>
              <td class="status-na">${getPercentage(summary.na)}%</td>
            </tr>
          </tbody>
        </table>
        
        <h2>Test Configuration</h2>
        <div class="config-section">
          <div class="config-item"><strong>Device:</strong> ${machines.join(', ')}</div>
          <div class="config-item"><strong>Operating System:</strong> ${osDetails.join(', ')}</div>
          <div class="config-item"><strong>Browsers:</strong> ${browsers.join(', ')}</div>
          <div class="config-item"><strong>Environment:</strong> ${report.environment}</div>
          <div class="config-item"><strong>Build Version:</strong> ${report.buildVersion}</div>
        </div>
        
        <h2>Executive Summary</h2>
        <div class="summary-text">
          <p>A total of <strong>${summary.total} test cases</strong> were executed during this testing cycle on <strong>${new Date(report.reportDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</strong>. The testing was conducted in the <strong>${report.environment}</strong> environment using build version <strong>${report.buildVersion}</strong>.</p>
          
          <p>Out of ${summary.total} test cases, <strong class="status-pass">${summary.passed} passed</strong> (${passPercentage}% pass rate), <strong class="status-fail">${summary.failed} failed</strong>, <strong class="status-blocked">${summary.blocked} were blocked</strong>, <strong class="status-untested">${summary.untested} remained untested</strong>, and <strong class="status-na">${summary.na} were marked as N/A</strong>.</p>
        </div>
      </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${report.reportTitle || 'report'}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="report-overview professional-report" ref={reportRef}>
      {/* 1. Header Section */}
      <div className="report-header-section">
        <div className="header-left">
          <div className="product-name">{report.team || 'Content Authenticity Initiative'}</div>
          <div className="report-type">Daily Test Pass Report – VQE</div>
        </div>
        <div className="header-right">
          <div className="report-date">
            <strong>Test Date:</strong> {new Date(report.reportDate).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
          <div className="export-buttons">
            <button className="btn btn-secondary btn-export" onClick={exportToPDF}>
              📄 Export PDF
            </button>
            <button className="btn btn-secondary btn-export" onClick={exportToHTML}>
              🌐 Export HTML
            </button>
          </div>
        </div>
      </div>

      {/* 2. Test Summary Table */}
      <div className="summary-section">
        <h3 className="section-heading">Test Execution Summary</h3>
        <table className="summary-table">
          <thead>
            <tr>
              <th>Total Test Cases</th>
              <th>Passed</th>
              <th>Failed</th>
              <th>Blocked</th>
              <th>Untested</th>
              <th>N/A</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>{summary.total}</strong></td>
              <td className="status-pass">{summary.passed}</td>
              <td className="status-fail">{summary.failed}</td>
              <td className="status-blocked">{summary.blocked}</td>
              <td className="status-untested">{summary.untested}</td>
              <td className="status-na">{summary.na}</td>
            </tr>
            <tr className="percentage-row">
              <td><strong>Percentages</strong></td>
              <td className="status-pass">{getPercentage(summary.passed)}%</td>
              <td className="status-fail">{getPercentage(summary.failed)}%</td>
              <td className="status-blocked">{getPercentage(summary.blocked)}%</td>
              <td className="status-untested">{getPercentage(summary.untested)}%</td>
              <td className="status-na">{getPercentage(summary.na)}%</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 3. Browser and Device Configuration */}
      <div className="config-section">
        <h3 className="section-heading">Test Configuration</h3>
        <div className="config-details">
          {machines.length > 0 && (
            <div className="config-item">
              <strong>Device:</strong> {machines.join(', ')}
            </div>
          )}
          {osDetails.length > 0 && (
            <div className="config-item">
              <strong>Operating System:</strong> {osDetails.join(', ')}
            </div>
          )}
          {browsers.length > 0 && (
            <div className="config-item">
              <strong>Browsers:</strong> {browsers.map((browser, idx) => (
                <span key={idx} className="browser-tag">{browser}</span>
              ))}
            </div>
          )}
          <div className="config-item">
            <strong>Environment:</strong> <span className="env-badge">{report.environment}</span>
          </div>
          <div className="config-item">
            <strong>Build Version:</strong> {report.buildVersion}
          </div>
        </div>
      </div>

      {/* 4. Test Notes and Remarks */}
      <div className="notes-section">
        <h3 className="section-heading">Test Notes & Remarks</h3>
        
        {bugs && bugs.length > 0 && (
          <div className="bugs-logged-section">
            <h4 className="subsection-heading">🐛 Bugs Logged Today</h4>
            <table className="bugs-table">
              <thead>
                <tr>
                  <th>Bug ID</th>
                  <th>Summary</th>
                  <th>Priority</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bugs.slice(0, 10).map((bug, idx) => (
                  <tr key={idx}>
                    <td className="bug-id">{bug.bugId}</td>
                    <td>{bug.summary}</td>
                    <td>
                      <span className={`priority-badge priority-${bug.priority?.toLowerCase()}`}>
                        {bug.priority}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge-small status-${bug.status?.toLowerCase().replace(' ', '-')}`}>
                        {bug.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="known-issues-section">
          <h4 className="subsection-heading">📝 Known Issues & Limitations</h4>
          <ul className="notes-list">
            {summary.blocked > 0 && (
              <li>{summary.blocked} test case(s) blocked due to environment/dependency issues</li>
            )}
            {summary.na > 0 && (
              <li>{summary.na} test case(s) marked as N/A (not applicable to current configuration)</li>
            )}
            {summary.untested > 0 && (
              <li>{summary.untested} test case(s) pending execution</li>
            )}
            {summary.failed > 0 && (
              <li>{summary.failed} test case(s) failed - under investigation</li>
            )}
          </ul>
        </div>
      </div>

      {/* 5. Summary Paragraph */}
      <div className="summary-paragraph-section">
        <h3 className="section-heading">Executive Summary</h3>
        <div className="summary-paragraph">
          <p>
            A total of <strong>{summary.total} test cases</strong> were executed during this testing cycle 
            on <strong>{new Date(report.reportDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</strong>.
            The testing was conducted in the <strong>{report.environment}</strong> environment 
            using build version <strong>{report.buildVersion}</strong>.
          </p>
          <p>
            Out of {summary.total} test cases, <strong className="highlight-pass">{summary.passed} passed</strong> ({passPercentage}% pass rate), 
            <strong className="highlight-fail"> {summary.failed} failed</strong>, 
            <strong className="highlight-blocked"> {summary.blocked} were blocked</strong>, 
            <strong className="highlight-untested"> {summary.untested} remained untested</strong>, 
            and <strong className="highlight-na"> {summary.na} were marked as N/A</strong>.
          </p>
          <p>
            Testing was performed across multiple configurations including {machines.length > 0 ? machines.join(', ') : 'standard test environment'} 
            {browsers.length > 0 && ` using ${browsers.join(', ')}`}. 
            All test results have been documented and {bugs && bugs.length > 0 ? `${bugs.length} new bugs were logged` : 'no new bugs were identified'} 
            in the tracking system.
          </p>
        </div>
      </div>

      {/* 6. Graph-Style Summary */}
      <div className="graph-section">
        <h3 className="section-heading">Test Results Distribution</h3>
        <div className="chart-container-horizontal">
          <Bar data={barChartData} options={barChartOptions} />
        </div>
        <div className="legend-horizontal">
          <div className="legend-item">
            <span className="legend-color" style={{backgroundColor: '#48bb78'}}></span>
            <span className="legend-label">Passed: {summary.passed} ({getPercentage(summary.passed)}%)</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{backgroundColor: '#f56565'}}></span>
            <span className="legend-label">Failed: {summary.failed} ({getPercentage(summary.failed)}%)</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{backgroundColor: '#ed8936'}}></span>
            <span className="legend-label">Blocked: {summary.blocked} ({getPercentage(summary.blocked)}%)</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{backgroundColor: '#4299e1'}}></span>
            <span className="legend-label">Untested: {summary.untested} ({getPercentage(summary.untested)}%)</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{backgroundColor: '#a0aec0'}}></span>
            <span className="legend-label">N/A: {summary.na} ({getPercentage(summary.na)}%)</span>
          </div>
        </div>
      </div>

      {/* 7. Device Configuration Table */}
      <div className="device-config-section">
        <h3 className="section-heading">Device Configuration Details</h3>
        <table className="device-table">
          <thead>
            <tr>
              <th>Device</th>
              <th>Operating System</th>
              <th>Browsers Tested</th>
              <th>Test Cases</th>
            </tr>
          </thead>
          <tbody>
            {machines.map((machine, idx) => (
              <tr key={idx}>
                <td className="device-name">{machine}</td>
                <td>{osDetails[idx] || 'N/A'}</td>
                <td>{browsers.join(', ')}</td>
                <td>{Math.floor(summary.total / machines.length)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 8. Summary and Test Configuration Note */}
      <div className="closing-section">
        <h3 className="section-heading">Summary & Test Configuration</h3>
        <div className="closing-note">
          <p>
            This report summarizes the test execution results for the {report.team || 'Content Authenticity Initiative'} project. 
            All tests were executed in a controlled {report.environment} environment to ensure consistency and reliability of results.
          </p>
          <p>
            <strong>Test Coverage:</strong> The testing covered core functionality, user workflows, browser compatibility, 
            and platform-specific features across {machines.length > 0 ? `${machines.length} device configuration(s)` : 'standard configurations'}.
          </p>
          <p>
            <strong>Quality Metrics:</strong> With a {passPercentage}% pass rate, 
            the build demonstrates {parseFloat(passPercentage) >= 90 ? 'excellent' : parseFloat(passPercentage) >= 75 ? 'good' : 'acceptable'} stability. 
            {summary.failed > 0 && ` The ${summary.failed} failed test case(s) are being investigated and will be addressed in the next iteration.`}
          </p>
          <p className="sign-off">
            <strong>Prepared by:</strong> QA Team | <strong>Report Date:</strong> {new Date(report.reportDate).toLocaleDateString()} | 
            <strong> Build:</strong> {report.buildVersion}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ReportOverview;

