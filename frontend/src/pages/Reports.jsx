import React, { useState, useContext, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

export const Reports = () => {
  const reportRef = useRef(null);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { token } = useContext(AuthContext);

  const headers = { Authorization: `Bearer ${token}` };

  const generateReport = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/matches/report/monthly?month=${month}&year=${year}`,
        { headers }
      );
      setReport(response.data.report);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate report');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = useReactToPrint({
    contentRef: reportRef,
    documentTitle: `KAINE FC Report - ${month}-${year}`,
    pageStyle: `
      @page {
        margin: 16mm;
      }

      @media print {
        body {
          background: #ffffff !important;
          color: #111827 !important;
        }

        .report-print {
          background: #ffffff !important;
          color: #111827 !important;
          box-shadow: none !important;
          padding: 0 !important;
        }

        .report-print * {
          color: inherit !important;
        }

        .report-print table {
          width: 100% !important;
          border-collapse: collapse !important;
        }

        .report-print th,
        .report-print td {
          border-color: #e5e7eb !important;
        }
      }
    `,
  });

  return (
    <div className="min-h-screen bg-gray-50/90 dark:bg-gray-900/90 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Monthly Reports</h1>

        {error && (
          <div className="bg-red-600 text-white p-4 rounded mb-6">
            {error}
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 mb-2">Month</label>
              <select
                value={month}
                onChange={(e) => setMonth(parseInt(e.target.value))}
                className="w-full border border-gray-300 dark:border-gray-600 rounded px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {new Date(2024, i).toLocaleString('default', { month: 'long' })}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 dark:text-gray-300 mb-2">Year</label>
              <select
                value={year}
                onChange={(e) => setYear(parseInt(e.target.value))}
                className="w-full border border-gray-300 dark:border-gray-600 rounded px-4 py-2 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                {Array.from({ length: 5 }, (_, i) => (
                  <option key={i} value={new Date().getFullYear() - i}>
                    {new Date().getFullYear() - i}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={generateReport}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition disabled:opacity-50"
              >
                {loading ? 'Generating...' : 'Generate Report'}
              </button>
            </div>
          </div>
        </div>

        {report && (
          <div>
            <div ref={reportRef} className="report-print bg-white dark:bg-gray-800 rounded-lg shadow p-8">
              <div className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  KAINE FC Monthly Report
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  {new Date(2024, month - 1).toLocaleString('default', { month: 'long' })} {year}
                </p>
              </div>

              <div className="mb-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 dark:bg-gray-700 p-4 rounded">
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Total Matches</p>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                      {report.totalMatches}
                    </p>
                  </div>
                </div>
              </div>

              {report.matches.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Match Details</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-100 dark:bg-gray-700">
                        <tr>
                          <th className="px-4 py-2 text-left text-gray-900 dark:text-white font-bold">Date</th>
                          <th className="px-4 py-2 text-left text-gray-900 dark:text-white font-bold">Playground</th>
                          <th className="px-4 py-2 text-left text-gray-900 dark:text-white font-bold">Referee</th>
                          <th className="px-4 py-2 text-left text-gray-900 dark:text-white font-bold">Adversary</th>
                        </tr>
                      </thead>
                      <tbody>
                        {report.matches.map(match => (
                          <tr key={match._id} className="border-t border-gray-200 dark:border-gray-700">
                            <td className="px-4 py-2 text-gray-900 dark:text-white">
                              {new Date(match.Date).toLocaleDateString()}
                            </td>
                            <td className="px-4 py-2 text-gray-900 dark:text-white">{match.Play_Ground}</td>
                            <td className="px-4 py-2 text-gray-900 dark:text-white">
                              {match.Ref_id.F_Name} {match.Ref_id.L_Name}
                            </td>
                            <td className="px-4 py-2 text-gray-900 dark:text-white">{match.Ad_id.Name}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Report generated on {new Date().toLocaleString()}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <button
                onClick={handlePrint}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded transition"
              >
                Print Report
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
