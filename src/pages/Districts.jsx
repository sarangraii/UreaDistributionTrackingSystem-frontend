import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import DistrictCard from '../components/DistrictCard';

const Districts = () => {
  const [districts, setDistricts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    state: '',
    description: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDistricts();
  }, []);

  const fetchDistricts = async () => {
    try {
      const { data } = await axios.get('/districts');
      setDistricts(data);
    } catch (error) {
      console.error('Error fetching districts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await axios.post('/districts', formData);
      setShowModal(false);
      setFormData({ name: '', code: '', state: '', description: '' });
      fetchDistricts();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create district');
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
        <h1>Districts Management</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + Add District
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {districts.map((district) => (
          <DistrictCard key={district._id} district={district} onUpdate={fetchDistricts} />
        ))}
      </div>

      {districts.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#999' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏢</div>
          <h3>No Districts Found</h3>
          <p>Add your first district to get started</p>
        </div>
      )}

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Add New District</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>District Name *</label>
                <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>District Code *</label>
                  <input type="text" name="code" className="form-control" value={formData.code} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label>State *</label>
                  <input type="text" name="state" className="form-control" value={formData.state} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea name="description" className="form-control" value={formData.description} onChange={handleChange} rows="3"></textarea>
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create District
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Districts;