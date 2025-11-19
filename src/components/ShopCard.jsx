import React from 'react';

const ShopCard = ({ shop }) => {
  return (
    <div className="card">
      <h3>{shop.name}</h3>
      <p style={{ color: '#777', marginBottom: '1rem' }}>
        Code: {shop.shopCode}
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Owner:</span>
          <strong>{shop.ownerName}</strong>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>District:</span>
          <strong>{shop.district?.name}</strong>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Phone:</span>
          <strong>{shop.phone}</strong>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid #eee' }}>
          <span>Available Stock:</span>
          <strong style={{ color: '#667eea' }}>
            {shop.availableStock} kg
          </strong>
        </div>
      </div>
    </div>
  );
};

export default ShopCard;