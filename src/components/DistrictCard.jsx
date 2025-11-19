import React from 'react';

const DistrictCard = ({ district, onClick }) => {
  return (
    <div className="card" onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <h3>{district.name}</h3>
      <p style={{ color: '#777', marginBottom: '1rem' }}>
        {district.state} ({district.code})
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Total Stock:</span>
          <strong>{district.totalStock} kg</strong>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Available:</span>
          <strong style={{ color: '#00b894' }}>
            {district.availableStock} kg
          </strong>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Distributed:</span>
          <strong style={{ color: '#667eea' }}>
            {district.distributedStock} kg
          </strong>
        </div>
      </div>
    </div>
  );
};

export default DistrictCard;