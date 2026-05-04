import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

export const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [adversaries, setAdversaries] = useState([]);
  const [referees, setReferees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    Date: '',
    Play_Ground: '',
    Ref_id: '',
    Ad_id: ''
  });
  const [error, setError] = useState('');
  const { token } = useContext(AuthContext);

  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    fetchMatches();
    fetchAdversaries();
    fetchReferees();
  }, []);

  const fetchMatches = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/matches`, { headers });
      setMatches(response.data.matches || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch matches');
    } finally {
      setLoading(false);
    }
  };

  const fetchAdversaries = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/adversaries`);
      setAdversaries(response.data.adversaries || []);
    } catch (err) {
      console.error('Failed to fetch adversaries');
    }
  };

  const fetchReferees = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/referees`);
      setReferees(response.data.referees || []);
    } catch (err) {
      console.error('Failed to fetch referees');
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
        await axios.put(
          `${import.meta.env.VITE_API_URL}/matches/${editingId}`,
          formData,
          { headers }
        );
        setEditingId(null);
      } else {
        await axios.post(
          `${import.meta.env.VITE_API_URL}/matches`,
          formData,
          { headers }
        );
      }
      setShowForm(false);
      setFormData({ Date: '', Play_Ground: '', Ref_id: '', Ad_id: '' });
      fetchMatches();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save match');
    }
  };

  const handleEdit = (match) => {
    setFormData({
      Date: match.Date.slice(0, 10),
      Play_Ground: match.Play_Ground,
      Ref_id: match.Ref_id._id,
      Ad_id: match.Ad_id._id
    });
    setEditingId(match._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/matches/${id}`, { headers });
        fetchMatches();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete match');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/90 dark:bg-gray-900/90 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Matches Management</h1>
          <button
            onClick={() => {
              setShowForm(!showForm);
              setEditingId(null);
              setFormData({ Date: '', Play_Ground: '', Ref_id: '', Ad_id: '' });
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition"
          >
            {showForm ? 'Cancel' : '+ New Match'}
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
                type="date"
                name="Date"
                value={formData.Date}
                onChange={handleChange}
                className="border border-gray-300 dark:border-gray-600 rounded px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
              <input
                type="text"
                name="Play_Ground"
                value={formData.Play_Ground}
                onChange={handleChange}
                placeholder="Playground"
                className="border border-gray-300 dark:border-gray-600 rounded px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
              <select
                name="Ref_id"
                value={formData.Ref_id}
                onChange={handleChange}
                className="border border-gray-300 dark:border-gray-600 rounded px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              >
                <option value="">Select Referee</option>
                {referees.map(ref => (
                  <option key={ref._id} value={ref._id}>
                    {ref.F_Name} {ref.L_Name}
                  </option>
                ))}
              </select>
              <select
                name="Ad_id"
                value={formData.Ad_id}
                onChange={handleChange}
                className="border border-gray-300 dark:border-gray-600 rounded px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              >
                <option value="">Select Adversary</option>
                {adversaries.map(adv => (
                  <option key={adv._id} value={adv._id}>
                    {adv.Name}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded transition"
            >
              {editingId ? 'Update Match' : 'Create Match'}
            </button>
          </form>
        )}

        {loading ? (
          <div className="text-center text-gray-600 dark:text-gray-400">Loading...</div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-x-auto">
            {matches.length === 0 ? (
              <p className="p-6 text-center text-gray-600 dark:text-gray-400">No matches yet. Create one!</p>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-900 dark:text-white font-bold">Date</th>
                    <th className="px-6 py-3 text-left text-gray-900 dark:text-white font-bold">Playground</th>
                    <th className="px-6 py-3 text-left text-gray-900 dark:text-white font-bold">Referee</th>
                    <th className="px-6 py-3 text-left text-gray-900 dark:text-white font-bold">Adversary</th>
                    <th className="px-6 py-3 text-left text-gray-900 dark:text-white font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {matches.map(match => (
                    <tr key={match._id} className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-6 py-4 text-gray-900 dark:text-white">
                        {new Date(match.Date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-gray-900 dark:text-white">{match.Play_Ground}</td>
                      <td className="px-6 py-4 text-gray-900 dark:text-white">
                        {match.Ref_id.F_Name} {match.Ref_id.L_Name}
                      </td>
                      <td className="px-6 py-4 text-gray-900 dark:text-white">{match.Ad_id.Name}</td>
                      <td className="px-6 py-4 space-x-2">
                        <button
                          onClick={() => handleEdit(match)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(match._id)}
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
