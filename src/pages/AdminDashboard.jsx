import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import StatsCard from '../components/StatsCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const { data } = await axios.get('/distributions/reports/dashboard');
      setStats(data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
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

  const chartData = stats?.recentDistributions?.map(dist => ({
    name: dist.farmerName.substring(0, 10),
    quantity: dist.quantity,
    amount: dist.totalAmount
  })) || [];

  return (
    <div className="container">
      <div className="page-header">
        <h1>Admin Dashboard</h1>
      </div>

      <div className="stats-grid">
        <StatsCard
          icon="🏪"
          title="Total Shops"
          value={stats?.shopStats?.totalShops || 0}
          color="blue"
        />
        <StatsCard
          icon="📦"
          title="Total Stock"
          value={`${stats?.shopStats?.totalStock || 0} kg`}
          color="green"
        />
        <StatsCard
          icon="📊"
          title="Distributed"
          value={`${stats?.distributionStats?.totalDistributed || 0} kg`}
          color="purple"
        />
        <StatsCard
          icon="💰"
          title="Total Revenue"
          value={`₹${stats?.distributionStats?.totalRevenue?.toLocaleString('en-IN') || 0}`}
          color="orange"
        />
      </div>

      {chartData.length > 0 && (
        <div className="card" style={{ marginTop: '2rem' }}>
          <h3>Recent Distributions</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="quantity" fill="#667eea" name="Quantity (kg)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="card" style={{ marginTop: '2rem' }}>
        <div className="card-header">
          <h2>Recent Distributions</h2>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Farmer</th>
                <th>Shop</th>
                <th>District</th>
                <th>Quantity</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {stats?.recentDistributions?.map((dist) => (
                <tr key={dist._id}>
                  <td>{dist.farmerName}</td>
                  <td>{dist.shop?.name}</td>
                  <td>{dist.district?.name}</td>
                  <td>{dist.quantity} kg</td>
                  <td>₹{dist.totalAmount}</td>
                  <td>{new Date(dist.distributionDate).toLocaleDateString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;