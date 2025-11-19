import React from 'react';

const StatsCard = ({ icon, title, value, color = 'blue' }) => {
  const colors = {
    blue: '#667eea',
    green: '#00b894',
    orange: '#fdcb6e',
    red: '#e17055',
    purple: '#6c5ce7'
  };

  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ background: `${colors[color]}20`, color: colors[color] }}>
        {icon}
      </div>
      <div className="stat-content">
        <div className="stat-value">{value}</div>
        <div className="stat-label">{title}</div>
      </div>
    </div>
  );
};

export default StatsCard;