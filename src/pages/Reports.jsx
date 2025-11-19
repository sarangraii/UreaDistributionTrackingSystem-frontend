import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const Reports = () => {
  const [activeReport, setActiveReport] = useState('district');
  const [districts, setDistricts] = useState([]);
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    district: '',
    startDate: '',
    endDate: ''
  });

  const COLORS = ['#667eea', '#00b894', '#fdcb6e', '#e17055', '#fd79a8', '#6c5ce7'];

  useEffect(() => {
    fetchDistricts();
  }, []);

  useEffect(() => {
    fetchReportData();
  }, [activeReport, filters]);

  const fetchDistricts = async () => {
    try {
      const { data } = await axios.get('/districts');
      setDistricts(data);
    } catch (error) {
      console.error('Error fetching districts:', error);
    }
  };

  const fetchReportData = async () => {
    setLoading(true);
    try {
      let endpoint = '';
      let params = {};

      switch (activeReport) {
        case 'district':
          endpoint = '/distributions/reports/district-wise';
          params = { startDate: filters.startDate, endDate: filters.endDate };
          break;
        case 'shop':
          endpoint = '/distributions/reports/shop-wise';
          params = { 
            district: filters.district, 
            startDate: filters.startDate, 
            endDate: filters.endDate 
          };
          break;
        case 'farmer':
          endpoint = '/distributions/reports/farmer-wise';
          params = { startDate: filters.startDate, endDate: filters.endDate };
          break;
        default:
          break;
      }

      const { data } = await axios.get(endpoint, { params });
      setReportData(data);
    } catch (error) {
      console.error('Error fetching report data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const getTotalQuantity = () => {
    return reportData.reduce((sum, item) => sum + item.totalQuantity, 0);
  };

  const getTotalAmount = () => {
    return reportData.reduce((sum, item) => sum + item.totalAmount, 0);
  };

  const getChartData = () => {
    return reportData.slice(0, 6).map(item => ({
      name: item.district?.name || item.shop?.name || item.farmerName,
      value: item.totalQuantity
    }));
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Reports & Analytics</h1>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button
          className={`btn ${activeReport === 'district' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveReport('district')}
        >
          District-wise
        </button>
        <button
          className={`btn ${activeReport === 'shop' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveReport('shop')}
        >
          Shop-wise
        </button>
        <button
          className={`btn ${activeReport === 'farmer' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveReport('farmer')}
        >
          Farmer-wise
        </button>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3>Filters</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          {activeReport === 'shop' && (
            <div>
              <label>District</label>
              <select name="district" value={filters.district} onChange={handleFilterChange} className="form-control">
                <option value="">All Districts</option>
                {districts.map((district) => (
                  <option key={district._id} value={district._id}>
                    {district.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label>Start Date</label>
            <input type="date" name="startDate" value={filters.startDate} onChange={handleFilterChange} className="form-control" />
          </div>

          <div>
            <label>End Date</label>
            <input type="date" name="endDate" value={filters.endDate} onChange={handleFilterChange} className="form-control" />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
        </div>
      ) : (
        <>
          <div className="stats-grid" style={{ marginBottom: '2rem' }}>
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <div className="stat-value">{reportData.length}</div>
                <div className="stat-label">Total Records</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📦</div>
              <div className="stat-content">
                <div className="stat-value">{getTotalQuantity()} kg</div>
                <div className="stat-label">Total Quantity</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-content">
                <div className="stat-value">₹{getTotalAmount().toLocaleString('en-IN')}</div>
                <div className="stat-label">Total Revenue</div>
              </div>
            </div>
          </div>

          {getChartData().length > 0 && (
            <div className="card" style={{ marginBottom: '2rem' }}>
              <h3>Distribution by {activeReport === 'district' ? 'District' : activeReport === 'shop' ? 'Shop' : 'Farmer'}</h3>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={getChartData()}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {getChartData().map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          <div className="card">
            <div className="card-header">
              <h2>
                {activeReport === 'district' && 'District-wise Report'}
                {activeReport === 'shop' && 'Shop-wise Report'}
                {activeReport === 'farmer' && 'Farmer-wise Report'}
              </h2>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    {activeReport === 'district' && <th>District</th>}
                    {activeReport === 'shop' && (
                      <>
                        <th>Shop Name</th>
                        <th>Shop Code</th>
                        <th>District</th>
                      </>
                    )}
                    {activeReport === 'farmer' && (
                      <>
                        <th>Farmer Name</th>
                        <th>Phone</th>
                        <th>Aadhar</th>
                      </>
                    )}
                    <th>Total Quantity (kg)</th>
                    <th>Total Amount (₹)</th>
                    <th>Distribution Count</th>
                    {activeReport === 'farmer' && <th>Last Distribution</th>}
                  </tr>
                </thead>
                <tbody>
                  {reportData.length === 0 ? (
                    <tr>
                      <td colSpan="10" style={{ textAlign: 'center', padding: '2rem' }}>
                        No data found for the selected filters
                      </td>
                    </tr>
                  ) : (
                    reportData.map((item, index) => (
                      <tr key={index}>
                        {activeReport === 'district' && (
                          <td>{item.district?.name}</td>
                        )}
                        {activeReport === 'shop' && (
                          <>
                            <td>{item.shop?.name}</td>
                            <td>{item.shop?.shopCode}</td>
                            <td>{item.district?.name}</td>
                          </>
                        )}
                        {activeReport === 'farmer' && (
                          <>
                            <td>{item.farmerName}</td>
                            <td>{item.farmerPhone}</td>
                            <td>{item._id}</td>
                          </>
                        )}
                        <td>{item.totalQuantity}</td>
                        <td>₹{item.totalAmount.toLocaleString('en-IN')}</td>
                        <td>{item.distributionCount}</td>
                        {activeReport === 'farmer' && (
                          <td>{new Date(item.lastDistribution).toLocaleDateString('en-IN')}</td>
                        )}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Reports;