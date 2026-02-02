import React from 'react';
import './ConfigSummary.css';

function ConfigSummary({ config }) {
  if (!config || Object.keys(config).length === 0) {
    return (
      <div className="card config-section">
        <h2 className="card-title">
          <span>⚙️</span> Configuration Summary
        </h2>
        <p className="no-config">No configuration data available. Upload a config file to see details.</p>
      </div>
    );
  }

  const testingMode = config.TestingMode || config.testingMode || 'System';
  const machines = config.Machines || config.machines || [];
  const browsers = config.Browsers || config.browsers || [];
  const devices = config.Devices || config.devices || [];
  const osDetails = config.OS || config.os || [];

  const getIcon = (item) => {
    const itemLower = item.toLowerCase();
    if (itemLower.includes('win')) return '🖥️';
    if (itemLower.includes('mac')) return '🍎';
    if (itemLower.includes('chrome')) return '🌐';
    if (itemLower.includes('firefox')) return '🦊';
    if (itemLower.includes('safari')) return '🧭';
    if (itemLower.includes('edge')) return '🔷';
    if (itemLower.includes('mobile') || itemLower.includes('phone')) return '📱';
    if (itemLower.includes('tablet')) return '📲';
    return '✓';
  };

  return (
    <div className="card config-section">
      <h2 className="card-title">
        <span>⚙️</span> Configuration Summary
      </h2>

      <div className="testing-mode-banner" style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '15px 20px',
        borderRadius: '8px',
        marginBottom: '20px',
        fontWeight: '600',
        fontSize: '16px',
        textAlign: 'center'
      }}>
        🔬 Testing Mode: <strong>{testingMode}</strong> Based Testing
      </div>

      {machines.length > 0 && (
        <div className="matrix-config" style={{
          background: '#f8f9fa',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '20px',
          border: '2px solid #e2e8f0'
        }}>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '700',
            marginBottom: '15px',
            color: '#2d3748',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span>🎯</span> Test Execution Matrix
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '12px'
          }}>
            {machines.map((machine, index) => (
              <div key={index} style={{
                background: 'white',
                padding: '15px',
                borderRadius: '8px',
                border: '2px solid #667eea',
                textAlign: 'center',
                fontWeight: '600',
                fontSize: '14px',
                color: '#667eea',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>
                  {getIcon(machine)}
                </div>
                {machine}
              </div>
            ))}
          </div>
          <p style={{
            marginTop: '15px',
            fontSize: '14px',
            color: '#718096',
            fontStyle: 'italic',
            textAlign: 'center'
          }}>
            ✓ Test cases executed across {machines.length} different machine configurations
          </p>
        </div>
      )}

      <div className="config-grid">
        {machines.length > 0 && (
          <div className="config-group">
            <h3 className="config-group-title">
              <span className="group-icon">🖥️</span>
              Machines ({machines.length})
            </h3>
            <div className="config-items">
              {machines.map((machine, index) => (
                <div key={index} className="config-item machine-item">
                  <span className="item-icon">{getIcon(machine)}</span>
                  <span className="item-text">{machine}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {browsers.length > 0 && (
          <div className="config-group">
            <h3 className="config-group-title">
              <span className="group-icon">🌐</span>
              Browsers ({browsers.length})
            </h3>
            <div className="config-items">
              {browsers.map((browser, index) => (
                <div key={index} className="config-item browser-item">
                  <span className="item-icon">{getIcon(browser)}</span>
                  <span className="item-text">{browser}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {osDetails.length > 0 && (
          <div className="config-group">
            <h3 className="config-group-title">
              <span className="group-icon">💿</span>
              Operating Systems ({osDetails.length})
            </h3>
            <div className="config-items">
              {osDetails.map((os, index) => (
                <div key={index} className="config-item os-item">
                  <span className="item-icon">{getIcon(os)}</span>
                  <span className="item-text">{os}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {devices.length > 0 && (
          <div className="config-group">
            <h3 className="config-group-title">
              <span className="group-icon">📱</span>
              Devices ({devices.length})
            </h3>
            <div className="config-items">
              {devices.map((device, index) => (
                <div key={index} className="config-item device-item">
                  <span className="item-icon">{getIcon(device)}</span>
                  <span className="item-text">{device}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="auto-summary">
        <h3 className="summary-title">📝 Auto-Generated Summary</h3>
        <p className="summary-text">
          Testing was conducted in <strong>{testingMode} mode</strong> across{' '}
          <strong>{machines.length} machine configuration(s)</strong>
          {browsers.length > 0 && (
            <> with <strong>{browsers.length} browser(s)</strong> ({browsers.join(', ')})</>
          )}
          {osDetails.length > 0 && (
            <> running <strong>{osDetails.length} operating system(s)</strong></>
          )}
          .
        </p>
      </div>
    </div>
  );
}

export default ConfigSummary;

