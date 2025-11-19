import React from 'react';

const DistributionTable = ({ distributions }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Date & Time</th>
            <th>Farmer Name</th>
            <th>Phone</th>
            <th>Aadhar</th>
            <th>Shop</th>
            <th>District</th>
            <th>Quantity (kg)</th>
            <th>Price/kg</th>
            <th>Total Amount</th>
            <th>Payment</th>
          </tr>
        </thead>
        <tbody>
          {distributions.length === 0 ? (
            <tr>
              <td colSpan="10" style={{ textAlign: 'center', padding: '2rem' }}>
                No distribution records found
              </td>
            </tr>
          ) : (
            distributions.map((dist) => (
              <tr key={dist._id}>
                <td>{formatDate(dist.distributionDate)}</td>
                <td>{dist.farmerName}</td>
                <td>{dist.farmerPhone}</td>
                <td>{dist.farmerAadhar}</td>
                <td>{dist.shop?.name}</td>
                <td>{dist.district?.name}</td>
                <td>{dist.quantity}</td>
                <td>₹{dist.price}</td>
                <td>₹{dist.totalAmount}</td>
                <td>
                  <span className={`badge badge-${dist.paymentMode === 'cash' ? 'success' : 'info'}`}>
                    {dist.paymentMode}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DistributionTable;