import React, { useState, useMemo } from 'react';
import './TestCaseTable.css';

function TestCaseTable({ testCases }) {
  const [filters, setFilters] = useState({
    status: 'All',
    machine: 'All',
    browser: 'All',
    search: ''
  });
  const [expandedMachines, setExpandedMachines] = useState({});

  const uniqueValues = useMemo(() => {
    return {
      statuses: ['All', ...new Set(testCases.map(tc => tc.status).filter(Boolean))],
      machines: ['All', ...new Set(testCases.map(tc => tc.machine).filter(Boolean))],
      browsers: ['All', ...new Set(testCases.map(tc => tc.browser).filter(Boolean))]
    };
  }, [testCases]);

  const filteredData = useMemo(() => {
    return testCases.filter(tc => {
      const matchesStatus = filters.status === 'All' || tc.status === filters.status;
      const matchesMachine = filters.machine === 'All' || tc.machine === filters.machine;
      const matchesBrowser = filters.browser === 'All' || tc.browser === filters.browser;
      const matchesSearch = !filters.search || 
        tc.testCaseId?.toLowerCase().includes(filters.search.toLowerCase()) ||
        tc.title?.toLowerCase().includes(filters.search.toLowerCase());
      
      return matchesStatus && matchesMachine && matchesBrowser && matchesSearch;
    });
  }, [testCases, filters]);

  const groupedByMachine = useMemo(() => {
    const groups = {};
    const machineOrder = ['Win', 'Win ARM', 'Mac', 'Mac ARM'];
    
    filteredData.forEach(tc => {
      const machine = tc.machine || 'Unknown';
      if (!groups[machine]) {
        groups[machine] = [];
      }
      groups[machine].push(tc);
    });

    // Sort machines by predefined order
    const sortedGroups = {};
    machineOrder.forEach(machine => {
      if (groups[machine]) {
        sortedGroups[machine] = groups[machine];
      }
    });
    
    // Add any machines not in the predefined order
    Object.keys(groups).forEach(machine => {
      if (!sortedGroups[machine]) {
        sortedGroups[machine] = groups[machine];
      }
    });

    return sortedGroups;
  }, [filteredData]);

  const toggleMachine = (machine) => {
    setExpandedMachines(prev => ({
      ...prev,
      [machine]: !prev[machine]
    }));
  };

  const toggleAllMachines = () => {
    const allMachines = Object.keys(groupedByMachine);
    const allExpanded = allMachines.every(m => expandedMachines[m]);
    
    const newState = {};
    allMachines.forEach(machine => {
      newState[machine] = !allExpanded;
    });
    setExpandedMachines(newState);
  };

  const getStatusBadge = (status) => {
    const statusLower = status?.toLowerCase() || 'untested';
    return <span className={`status-badge status-${statusLower}`}>{status}</span>;
  };

  const getMachineIcon = (machine) => {
    const machineLower = machine?.toLowerCase() || '';
    if (machineLower.includes('win')) return '🖥️';
    if (machineLower.includes('mac')) return '🍎';
    return '💻';
  };

  const getMachineStats = (cases) => {
    const stats = {
      total: cases.length,
      passed: cases.filter(tc => tc.status?.toLowerCase() === 'pass').length,
      failed: cases.filter(tc => tc.status?.toLowerCase() === 'fail').length,
      blocked: cases.filter(tc => tc.status?.toLowerCase() === 'blocked').length,
      na: cases.filter(tc => tc.status?.toLowerCase() === 'n/a').length,
      untested: cases.filter(tc => tc.status?.toLowerCase() === 'untested').length
    };
    return stats;
  };

  return (
    <div className="card test-case-section">
      <h2 className="card-title">
        <span>📝</span> Detailed Test Case Results
        <span className="count-badge">{filteredData.length} / {testCases.length}</span>
      </h2>

      <div className="filters">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search test cases..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />

        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="filter-select"
        >
          {uniqueValues.statuses.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>

        <select
          value={filters.machine}
          onChange={(e) => setFilters({ ...filters, machine: e.target.value })}
          className="filter-select"
        >
          {uniqueValues.machines.map(machine => (
            <option key={machine} value={machine}>{machine || 'All'}</option>
          ))}
        </select>

        <select
          value={filters.browser}
          onChange={(e) => setFilters({ ...filters, browser: e.target.value })}
          className="filter-select"
        >
          {uniqueValues.browsers.map(browser => (
            <option key={browser} value={browser}>{browser || 'All'}</option>
          ))}
        </select>

        <button 
          className="btn btn-secondary btn-reset"
          onClick={() => setFilters({ status: 'All', machine: 'All', browser: 'All', search: '' })}
        >
          🔄 Reset
        </button>

        <button 
          className="btn btn-secondary"
          onClick={toggleAllMachines}
        >
          {Object.keys(groupedByMachine).every(m => expandedMachines[m]) ? '📕 Collapse All' : '📖 Expand All'}
        </button>
      </div>

      <div className="machine-groups">
        {Object.keys(groupedByMachine).length > 0 ? (
          Object.entries(groupedByMachine).map(([machine, cases]) => {
            const stats = getMachineStats(cases);
            const isExpanded = expandedMachines[machine];
            
            return (
              <div key={machine} className="machine-group">
                <div 
                  className="machine-header"
                  onClick={() => toggleMachine(machine)}
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    padding: '15px 20px',
                    borderRadius: '8px',
                    marginBottom: isExpanded ? '15px' : '10px',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '24px' }}>{getMachineIcon(machine)}</span>
                    <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '700' }}>{machine}</h3>
                    <span style={{ 
                      background: 'rgba(255,255,255,0.2)', 
                      padding: '4px 12px', 
                      borderRadius: '12px',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}>
                      {stats.total} test{stats.total !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '14px' }}>
                      {stats.passed > 0 && (
                        <span style={{ background: 'rgba(72,187,120,0.9)', padding: '4px 10px', borderRadius: '8px', fontWeight: '600' }}>
                          ✅ {stats.passed}
                        </span>
                      )}
                      {stats.failed > 0 && (
                        <span style={{ background: 'rgba(245,101,101,0.9)', padding: '4px 10px', borderRadius: '8px', fontWeight: '600' }}>
                          ❌ {stats.failed}
                        </span>
                      )}
                      {stats.blocked > 0 && (
                        <span style={{ background: 'rgba(237,137,54,0.9)', padding: '4px 10px', borderRadius: '8px', fontWeight: '600' }}>
                          🚫 {stats.blocked}
                        </span>
                      )}
                      {stats.untested > 0 && (
                        <span style={{ background: 'rgba(66,153,225,0.9)', padding: '4px 10px', borderRadius: '8px', fontWeight: '600' }}>
                          ⏸️ {stats.untested}
                        </span>
                      )}
                      {stats.na > 0 && (
                        <span style={{ background: 'rgba(160,174,192,0.9)', padding: '4px 10px', borderRadius: '8px', fontWeight: '600' }}>
                          ➖ {stats.na}
                        </span>
                      )}
                    </div>
                    <span style={{ fontSize: '20px', transition: 'transform 0.3s', transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                      ▼
                    </span>
                  </div>
                </div>

                {isExpanded && (
                  <div className="table-container" style={{ marginBottom: '20px' }}>
                    <table className="test-table">
                      <thead>
                        <tr>
                          <th>Test Case ID</th>
                          <th>Title</th>
                          <th>Browser</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cases.map((tc, index) => (
                          <tr key={index}>
                            <td className="tc-id">{tc.testCaseId}</td>
                            <td className="tc-title">{tc.title}</td>
                            <td>{tc.browser}</td>
                            <td>{getStatusBadge(tc.status)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="no-data" style={{ textAlign: 'center', padding: '40px', color: '#718096' }}>
            No test cases match the current filters
          </div>
        )}
      </div>
    </div>
  );
}

export default TestCaseTable;

