import React, { useState, useEffect } from 'react';
import axios from '../api/axios';

const StockManagement = () => {
  const [districts, setDistricts] = useState([]);
  const [shops, setShops] = useState([]);
  const [stockRecords, setStockRecords] = useState([]);
  const [activeTab, setActiveTab] = useState('district');
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    district: '',
    shop: '',
    quantity: '',
    batchNumber: '',
    supplierName: '',
    remarks: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (formData.district) {
      fetchShopsByDistrict(formData.district);
    }
  }, [formData.district]);

  const fetchData = async () => {
    try {
      const [districtsRes, stockRes] = await Promise.all([
        axios.get('/districts'),
        axios.get('/stock')
      ]);

      setDistricts(districtsRes.data);
      setStockRecords(stockRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchShopsByDistrict = async (districtId) => {
    try {
      const { data } = await axios.get('/shops', { params: { district: districtId } });
      setShops(data);
    } catch (error) {
      console.error('Error fetching shops:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const endpoint = activeTab === 'district' ? '/stock/district' : '/stock/shop';
      const payload = activeTab === 'district'
        ? {
            district: formData.district,
            quantity: Number(formData.quantity),
            batchNumber: formData.batchNumber,
            supplierName: formData.supplierName,
            remarks: formData.remarks
          }
        : {
            shop: formData.shop,
            quantity: Number(formData.quantity),
            batchNumber: formData.batchNumber,
            remarks: formData.remarks
          };

      await axios.post(endpoint, payload);
      setSuccess('Stock added successfully!');
      setFormData({
        district: '',
        shop: '',
        quantity: '',
        batchNumber: '',
        supplierName: '',
        remarks: ''
      });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add stock');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Stock Management</h1>
      </div>

      <div className="card">
        <div style={{ display: 'flex', borderBottom: '1px solid #ddd' }}>
          <button
            className={`btn ${activeTab === 'district' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('district')}
            style={{ borderRadius: '5px 5px 0 0' }}
          >
            Add District Stock
          </button>
          <button
            className={`btn ${activeTab === 'shop' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('shop')}
            style={{ borderRadius: '5px 5px 0 0' }}
          >
            Transfer to Shop
          </button>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit} style={{ padding: '1.5rem' }}>
          {activeTab === 'district' ? (
            <>
              <div className="form-group">
                <label>Select District *</label>
                <select name="district" className="form-control" value={formData.district} onChange={handleChange} required>
                  <option value="">Choose District</option>
                  {districts.map((district) => (
                    <option key={district._id} value={district._id}>
                      {district.name} (Available: {district.availableStock} kg)
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Quantity (kg) *</label>
                  <input type="number" name="quantity" className="form-control" value={formData.quantity} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label>Batch Number *</label>
                  <input type="text" name="batchNumber" className="form-control" value={formData.batchNumber} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-group">
                <label>Supplier Name</label>
                <input type="text" name="supplierName" className="form-control" value={formData.supplierName} onChange={handleChange} />
              </div>
            </>
          ) : (
            <>
              <div className="form-group">
                <label>Select District *</label>
                <select name="district" className="form-control" value={formData.district} onChange={handleChange} required>
                  <option value="">Choose District</option>
                  {districts.map((district) => (
                    <option key={district._id} value={district._id}>
                      {district.name} (Available: {district.availableStock} kg)
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Select Shop *</label>
                <select name="shop" className="form-control" value={formData.shop} onChange={handleChange} required disabled={!formData.district}>
                  <option value="">Choose Shop</option>
                  {shops.map((shop) => (
                    <option key={shop._id} value={shop._id}>
                      {shop.name} - {shop.shopCode}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Quantity (kg) *</label>
                  <input type="number" name="quantity" className="form-control" value={formData.quantity} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label>Batch Number *</label>
                  <input type="text" name="batchNumber" className="form-control" value={formData.batchNumber} onChange={handleChange} required />
                </div>
              </div>
            </>
          )}

          <div className="form-group">
            <label>Remarks</label>
            <textarea name="remarks" className="form-control" value={formData.remarks} onChange={handleChange} rows="3"></textarea>
          </div>

          <button type="submit" className="btn btn-primary">
            {activeTab === 'district' ? 'Add Stock to District' : 'Transfer Stock to Shop'}
          </button>
        </form>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <div className="card-header">
          <h2>Recent Stock Records</h2>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>District</th>
                <th>Shop</th>
                <th>Quantity</th>
                <th>Batch Number</th>
                <th>Added By</th>
              </tr>
            </thead>
            <tbody>
              {stockRecords.slice(0, 10).map((record) => (
                <tr key={record._id}>
                  <td>{new Date(record.createdAt).toLocaleDateString('en-IN')}</td>
                  <td>
                    <span className={`badge ${record.type === 'district_stock' ? 'badge-info' : 'badge-success'}`}>
                      {record.type === 'district_stock' ? 'District' : 'Shop Transfer'}
                    </span>
                  </td>
                  <td>{record.district?.name || '-'}</td>
                  <td>{record.shop?.name || '-'}</td>
                  <td>{record.quantity} kg</td>
                  <td>{record.batchNumber}</td>
                  <td>{record.addedBy?.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StockManagement;