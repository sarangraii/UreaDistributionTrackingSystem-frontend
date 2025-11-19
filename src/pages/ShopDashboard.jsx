import React, { useState, useEffect, useContext } from 'react';
import axios from '../api/axios';
import StatsCard from '../components/StatsCard';
import { AuthContext } from '../context/AuthContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ShopDashboard = () => {
  const { user } = useContext(AuthContext);
  const [shop, setShop] = useState(null);
  const [distributions, setDistributions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShopData();
  }, []);

  const fetchShopData = async () => {
    try {
      const [shopRes, distRes] = await Promise.all([
        axios.get(`/shops/${user.shop._id}`),
        axios.get('/distributions')
      ]);

      setShop(shopRes.data);
      setDistributions(distRes.data.slice(0, 10));
    } catch (error) {
      console.error('Error fetching shop data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  const totalDistributed = distributions.reduce((sum, d) => sum + d.quantity, 0);
  const totalRevenue = distributions.reduce((sum, d) => sum + d.totalAmount, 0);

  const chartData = distributions.slice(0, 7).reverse().map(dist => ({
    date: new Date(dist.distributionDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
    quantity: dist.quantity
  }));

  return (
    <div className="container">
      <div className="page-header">
        <h1>Shop Dashboard</h1>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2>{shop?.name}</h2>
        <p style={{ color: '#777' }}>Shop Code: {shop?.shopCode} | District: {shop?.district?.name}</p>
        <p style={{ color: '#777' }}>Owner: {shop?.ownerName} | Phone: {shop?.phone}</p>
      </div>

      <div className="stats-grid">
        <StatsCard
          icon="📦"
          title="Total Stock"
          value={`${shop?.totalStock || 0} kg`}
          color="blue"
        />
        <StatsCard
          icon="✅"
          title="Available Stock"
          value={`${shop?.availableStock || 0} kg`}
          color="green"
        />
        <StatsCard
          icon="📊"
          title="Distributed"
          value={`${shop?.distributedStock || 0} kg`}
          color="orange"
        />
        <StatsCard
          icon="💰"
          title="Revenue"
          value={`₹${totalRevenue.toLocaleString('en-IN')}`}
          color="red"
        />
      </div>

      {chartData.length > 0 && (
        <div className="card" style={{ marginTop: '2rem' }}>
          <h3>Distribution Trend (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="quantity" stroke="#8884d8" activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3>Recent Distributions</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Beneficiary</th>
              <th>Quantity</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {distributions.map((dist) => (
              <tr key={dist._id}>
                <td>{new Date(dist.distributionDate).toLocaleDateString('en-IN')}</td>
                <td>{dist.beneficiary?.name || 'N/A'}</td>
                <td>{dist.quantity} kg</td>
                <td>₹{dist.totalAmount?.toLocaleString('en-IN') || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ShopDashboard;