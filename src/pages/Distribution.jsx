import React, { useState, useEffect, useContext } from 'react';
import axios from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import DistributionTable from '../components/DistributionTable';

const Distribution = () => {
  const { user } = useContext(AuthContext);
  const [distributions, setDistributions] = useState([]);
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    shop: user.role === 'shopkeeper' ? user.shop._id : '',
    farmerName: '',
    farmerPhone: '',
    farmerAadhar: '',
    quantity: '',
    price: '300',
    paymentMode: 'cash',
    transactionId: '',
    remarks: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const distributionsRes = await axios.get('/distributions');
      setDistributions(distributionsRes.data);

      if (user.role === 'admin') {
        const shopsRes = await axios.get('/shops');
        setShops(shopsRes.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await axios.post('/distributions', {
        ...formData,
        quantity: Number(formData.quantity),
        price: Number(formData.price)
      });

      setSuccess('Distribution recorded successfully!');
      setShowModal(false);
      setFormData({
        shop: user.role === 'shopkeeper' ? user.shop._id : '',
        farmerName: '',
        farmerPhone: '',
        farmerAadhar: '',
        quantity: '',
        price: '300',
        paymentMode: 'cash',
        transactionId: '',
        remarks: ''
      });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to record distribution');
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
        <h1>Distribution Records</h1>
        <button className="btn btn-success" onClick={() => setShowModal(true)}>
          + Record Distribution
        </button>
      </div>

      {success && <div className="alert alert-success">{success}</div>}

      <div className="card">
        <div className="card-header">
          <h2>All Distributions</h2>
        </div>
        <DistributionTable distributions={distributions} />
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Record New Distribution</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              {user.role === 'admin' && (
                <div className="form-group">
                  <label>Select Shop *</label>
                  <select name="shop" className="form-control" value={formData.shop} onChange={handleChange} required>
                    <option value="">Choose Shop</option>
                    {shops.map((shop) => (
                      <option key={shop._id} value={shop._id}>
                        {shop.name} - {shop.shopCode} (Stock: {shop.availableStock} kg)
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Farmer Name *</label>
                  <input type="text" name="farmerName" className="form-control" value={formData.farmerName} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label>Farmer Phone *</label>
                  <input type="tel" name="farmerPhone" className="form-control" value={formData.farmerPhone} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-group">
                <label>Farmer Aadhar Number *</label>
                <input type="text" name="farmerAadhar" className="form-control" value={formData.farmerAadhar} onChange={handleChange} maxLength="12" required />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Quantity (kg) *</label>
                  <input type="number" name="quantity" className="form-control" value={formData.quantity} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label>Price per kg (₹) *</label>
                  <input type="number" name="price" className="form-control" value={formData.price} onChange={handleChange} required />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Payment Mode *</label>
                  <select name="paymentMode" className="form-control" value={formData.paymentMode} onChange={handleChange} required>
                    <option value="cash">Cash</option>
                    <option value="upi">UPI</option>
                    <option value="bank_transfer">Bank Transfer</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Transaction ID</label>
                  <input
                    type="text"
                    name="transactionId"
                    className="form-control"
                    value={formData.transactionId}
                    onChange={handleChange}
                    placeholder="For UPI/Bank Transfer"
                    disabled={formData.paymentMode === 'cash'}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Remarks</label>
                <textarea name="remarks" className="form-control" value={formData.remarks} onChange={handleChange} rows="3"></textarea>
              </div>

              <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '4px', marginBottom: '1rem' }}>
                <strong>Total Amount: ₹{(formData.quantity * formData.price) || 0}</strong>
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Record Distribution
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Distribution;