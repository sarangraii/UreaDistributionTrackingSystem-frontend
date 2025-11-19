import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import ShopCard from '../components/ShopCard';

const Shops = () => {
  const [shops, setShops] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    shopCode: '',
    district: '',
    ownerName: '',
    address: '',
    phone: '',
    licenseNumber: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, [selectedDistrict]);

  const fetchData = async () => {
    try {
      const [shopsRes, districtsRes] = await Promise.all([
        axios.get('/shops', { params: selectedDistrict ? { district: selectedDistrict } : {} }),
        axios.get('/districts')
      ]);

      setShops(shopsRes.data);
      setDistricts(districtsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await axios.post('/shops', formData);
      setShowModal(false);
      setFormData({
        name: '',
        shopCode: '',
        district: '',
        ownerName: '',
        address: '',
        phone: '',
        licenseNumber: ''
      });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create shop');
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
        <h1>Shops Management</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Add Shop
        </button>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label>Filter by District</label>
          <select
            className="form-control"
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
          >
            <option value="">All Districts</option>
            {districts.map((district) => (
              <option key={district._id} value={district._id}>
                {district.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {shops.map((shop) => (
          <ShopCard key={shop._id} shop={shop} onUpdate={fetchData} />
        ))}
      </div>

      {shops.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#999' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏪</div>
          <h3>No Shops Found</h3>
          <p>Add your first shop to get started</p>
        </div>
      )}

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Add New Shop</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Shop Name *</label>
                  <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label>Shop Code *</label>
                  <input type="text" name="shopCode" className="form-control" value={formData.shopCode} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-group">
                <label>District *</label>
                <select name="district" className="form-control" value={formData.district} onChange={handleChange} required>
                  <option value="">Select District</option>
                  {districts.map((district) => (
                    <option key={district._id} value={district._id}>
                      {district.name}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Owner Name *</label>
                  <input type="text" name="ownerName" className="form-control" value={formData.ownerName} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label>Phone *</label>
                  <input type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-group">
                <label>Address *</label>
                <textarea name="address" className="form-control" value={formData.address} onChange={handleChange} rows="3" required></textarea>
              </div>

              <div className="form-group">
                <label>License Number</label>
                <input type="text" name="licenseNumber" className="form-control" value={formData.licenseNumber} onChange={handleChange} />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Shop
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shops;