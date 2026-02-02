import React, { useState, useMemo } from 'react';
import './BugTracker.css';

function BugTracker({ bugs }) {
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const uniqueStatuses = useMemo(() => {
    return ['All', ...new Set(bugs.map(bug => bug.status).filter(Boolean))];
  }, [bugs]);

  const uniquePriorities = useMemo(() => {
    return ['All', ...new Set(bugs.map(bug => bug.priority).filter(Boolean))];
  }, [bugs]);

  const filteredBugs = useMemo(() => {
    return bugs.filter(bug => {
      const matchesStatus = filterStatus === 'All' || bug.status === filterStatus;
      const matchesPriority = filterPriority === 'All' || bug.priority === filterPriority;
      const matchesSearch = !searchTerm ||
        bug.bugId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bug.summary?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bug.reporter?.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesStatus && matchesPriority && matchesSearch;
    });
  }, [bugs, filterStatus, filterPriority, searchTerm]);

  const getPriorityBadge = (priority) => {
    const priorityLower = priority?.toLowerCase() || 'medium';
    return <span className={`status-badge priority-${priorityLower}`}>{priority}</span>;
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      'Open': 'bug-status-open',
      'In Progress': 'bug-status-progress',
      'Resolved': 'bug-status-resolved',
      'Closed': 'bug-status-closed'
    };
    
    const className = statusClasses[status] || 'bug-status-default';
    return <span className={`bug-status-badge ${className}`}>{status}</span>;
  };

  const criticalBugs = filteredBugs.filter(bug => 
    bug.priority?.toLowerCase() === 'critical' || bug.priority?.toLowerCase() === 'high'
  );

  return (
    <div className="card bug-tracker-section">
      <h2 className="card-title">
        <span>🐛</span> Jira Bug Tracker
        <div className="bug-badges">
          <span className="count-badge">{filteredBugs.length} Total</span>
          {criticalBugs.length > 0 && (
            <span className="count-badge critical">⚠️ {criticalBugs.length} Critical/High</span>
          )}
        </div>
      </h2>

      <div className="filters">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search bugs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-select"
        >
          {uniqueStatuses.map(status => (
            <option key={status} value={status}>
              {status === 'All' ? 'All Statuses' : status}
            </option>
          ))}
        </select>

        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="filter-select"
        >
          {uniquePriorities.map(priority => (
            <option key={priority} value={priority}>
              {priority === 'All' ? 'All Priorities' : priority}
            </option>
          ))}
        </select>

        <button 
          className="btn btn-secondary btn-reset"
          onClick={() => {
            setFilterStatus('All');
            setFilterPriority('All');
            setSearchTerm('');
          }}
        >
          🔄 Reset
        </button>
      </div>

      <div className="table-container">
        <table className="bug-table">
          <thead>
            <tr>
              <th>Bug ID</th>
              <th>Summary</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Reporter</th>
              <th>Date Logged</th>
            </tr>
          </thead>
          <tbody>
            {filteredBugs.length > 0 ? (
              filteredBugs.map((bug, index) => (
                <tr key={index} className={
                  bug.priority?.toLowerCase() === 'critical' || bug.priority?.toLowerCase() === 'high' 
                    ? 'high-priority-row' 
                    : ''
                }>
                  <td className="bug-id">{bug.bugId}</td>
                  <td className="bug-summary">{bug.summary}</td>
                  <td>{getPriorityBadge(bug.priority)}</td>
                  <td>{getStatusBadge(bug.status)}</td>
                  <td className="reporter">{bug.reporter}</td>
                  <td className="date">{bug.dateLogged}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-data">
                  {bugs.length === 0 ? 'No bugs reported yet! 🎉' : 'No bugs match the current filters'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BugTracker;

