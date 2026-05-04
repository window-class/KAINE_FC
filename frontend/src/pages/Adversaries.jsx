import React, { useState, useEffect } from 'react';
import axios from 'axios';

export const Adversaries = () => {
  const [adversaries, setAdversaries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ Name: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAdversaries();
  }, []);

  const fetchAdversaries = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/adversaries`);
      setAdversaries(response.data.adversaries || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch adversaries');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (editingId) {
        await axios.put(`${import.meta.env.VITE_API_URL}/adversaries/${editingId}`, formData);
        setEditingId(null);
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL}/adversaries`, formData);
      }
      setShowForm(false);
      setFormData({ Name: '' });
      fetchAdversaries();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save adversary');
    }
  };

  const handleEdit = (adversary) => {
    setFormData({ Name: adversary.Name });
    setEditingId(adversary._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/adversaries/${id}`);
        fetchAdversaries();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete adversary');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/90 dark:bg-gray-900/90 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Adversaries Management</h1>
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingId(null);
              setFormData({ Name: '' });
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition"
          >
            {showForm ? 'Cancel' : '+ New Adversary'}
          </button>
        </div>

        {error && (
          <div className="bg-red-600 text-white p-4 rounded mb-6">
            {error}
          </div>
        )}

        {showForm && (
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-8">
            <input
              type="text"
              name="Name"
              value={formData.Name}
              onChange={handleChange}
              placeholder="Team Name"
              className="w-full border border-gray-300 dark:border-gray-600 rounded px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white mb-4"
              required
            />
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded transition"
            >
              {editingId ? 'Update Adversary' : 'Create Adversary'}
            </button>
          </form>
        )}

        {loading ? (
          <div className="text-center text-gray-600 dark:text-gray-400">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {adversaries.length === 0 ? (
              <p className="col-span-full text-center text-gray-600 dark:text-gray-400 py-8">
                No adversaries yet.
              </p>
            ) : (
              adversaries.map(adversary => (
                <div key={adversary._id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{adversary.Name}</h3>
                  <div className="space-x-2">
                    <button
                      onClick={() => handleEdit(adversary)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(adversary._id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
