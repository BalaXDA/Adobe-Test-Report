import React from 'react';
import './Header.css';

function Header({ selectedTeam, onTeamChange, onShowHistory, showHistory }) {
  const teams = ['All', 'Photoshop Express', 'CAI', 'CC Your Work', 'Lightroom', 'Illustrator'];

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <div className="logo">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="8" fill="white" opacity="0.2"/>
              <path d="M12 10h16v4H12z" fill="white"/>
              <path d="M12 18h10v4H12z" fill="white"/>
              <path d="M12 26h16v4H12z" fill="white"/>
            </svg>
          </div>
          <h1 className="header-title">Adobe Testing Report Portal</h1>
        </div>
        
        <div className="header-right">
          <div className="team-selector">
            <label htmlFor="team-select">Team:</label>
            <select 
              id="team-select"
              value={selectedTeam} 
              onChange={(e) => onTeamChange(e.target.value)}
            >
              {teams.map(team => (
                <option key={team} value={team}>{team}</option>
              ))}
            </select>
          </div>
          
          <button className="btn btn-header" onClick={onShowHistory}>
            {showHistory ? '📊 New Report' : '📁 Report History'}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;

