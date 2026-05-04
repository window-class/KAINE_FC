import React, { useState, useEffect } from 'react';
import axios from 'axios';

export const Referees = () => {
  const [referees, setReferees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    F_Name: '',
    L_Name: '',
    Age: '',
    Sex: '',
    Telephone: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReferees();
  }, []);

  const fetchReferees = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/referees`);
      setReferees(response.data.referees || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch referees');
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
        await axios.put(`${import.meta.env.VITE_API_URL}/referees/${editingId}`, formData);
        setEditingId(null);
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL}/referees`, formData);
      }
      setShowForm(false);
      setFormData({ F_Name: '', L_Name: '', Age: '', Sex: '', Telephone: '' });
      fetchReferees();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save referee');
    }
  };

  const handleEdit = (referee) => {
    setFormData(referee);
    setEditingId(referee._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/referees/${id}`);
        fetchReferees();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete referee');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/90 dark:bg-gray-900/90 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Referees Management</h1>
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingId(null);
              setFormData({ F_Name: '', L_Name: '', Age: '', Sex: '', Telephone: '' });
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition"
          >
            {showForm ? 'Cancel' : '+ New Referee'}
          </button>
        </div>

        {error && (
          <div className="bg-red-600 text-white p-4 rounded mb-6">
            {error}
          </div>
        )}

        {showForm && (
          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="F_Name"
                value={formData.F_Name}
                onChange={handleChange}
                placeholder="First Name"
                className="border border-gray-300 dark:border-gray-600 rounded px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
              <input
                type="text"
                name="L_Name"
                value={formData.L_Name}
                onChange={handleChange}
                placeholder="Last Name"
                className="border border-gray-300 dark:border-gray-600 rounded px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
              <input
                type="number"
                name="Age"
                value={formData.Age}
                onChange={handleChange}
                placeholder="Age"
                min="18"
                className="border border-gray-300 dark:border-gray-600 rounded px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
              <select
                name="Sex"
                value={formData.Sex}
                onChange={handleChange}
                className="border border-gray-300 dark:border-gray-600 rounded px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              <input
                type="tel"
                name="Telephone"
                value={formData.Telephone}
                onChange={handleChange}
                placeholder="Telephone"
                className="col-span-2 border border-gray-300 dark:border-gray-600 rounded px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
            </div>
            <button
              type="submit"
              className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded transition"
            >
              {editingId ? 'Update Referee' : 'Create Referee'}
            </button>
          </form>
        )}

        {loading ? (
          <div className="text-center text-gray-600 dark:text-gray-400">Loading...</div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-x-auto">
            {referees.length === 0 ? (
              <p className="p-6 text-center text-gray-600 dark:text-gray-400">No referees yet.</p>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-900 dark:text-white font-bold">Name</th>
                    <th className="px-6 py-3 text-left text-gray-900 dark:text-white font-bold">Age</th>
                    <th className="px-6 py-3 text-left text-gray-900 dark:text-white font-bold">Gender</th>
                    <th className="px-6 py-3 text-left text-gray-900 dark:text-white font-bold">Telephone</th>
                    <th className="px-6 py-3 text-left text-gray-900 dark:text-white font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {referees.map(referee => (
                    <tr key={referee._id} className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-6 py-4 text-gray-900 dark:text-white">
                        {referee.F_Name} {referee.L_Name}
                      </td>
                      <td className="px-6 py-4 text-gray-900 dark:text-white">{referee.Age}</td>
                      <td className="px-6 py-4 text-gray-900 dark:text-white">{referee.Sex}</td>
                      <td className="px-6 py-4 text-gray-900 dark:text-white">{referee.Telephone}</td>
                      <td className="px-6 py-4 space-x-2">
                        <button
                          onClick={() => handleEdit(referee)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(referee._id)}
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
