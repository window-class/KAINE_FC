import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-50/90 dark:bg-gray-900/90">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-8">
          <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">
            Welcome, {user?.u_Name}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage KAINE FC matches, referees, and adversaries
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Matches */}
          <Link to="/matches" className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow p-6 transition transform hover:scale-105">
            <div className="text-3xl mb-2">⚽</div>
            <h3 className="text-xl font-bold mb-2">Matches</h3>
            <p className="text-sm opacity-90">Create and manage club matches</p>
          </Link>

          {/* Card 2: Referees */}
          <Link to="/referees" className="bg-red-600 hover:bg-red-700 text-white rounded-lg shadow p-6 transition transform hover:scale-105">
            <div className="text-3xl mb-2">🏅</div>
            <h3 className="text-xl font-bold mb-2">Referees</h3>
            <p className="text-sm opacity-90">Manage match referees</p>
          </Link>

          {/* Card 3: Adversaries */}
          <Link to="/adversaries" className="bg-green-600 hover:bg-green-700 text-white rounded-lg shadow p-6 transition transform hover:scale-105">
            <div className="text-3xl mb-2">👥</div>
            <h3 className="text-xl font-bold mb-2">Adversaries</h3>
            <p className="text-sm opacity-90">Manage opponent teams</p>
          </Link>

          {/* Card 4: Reports */}
          <Link to="/reports" className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg shadow p-6 transition transform hover:scale-105">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="text-xl font-bold mb-2">Reports</h3>
            <p className="text-sm opacity-90">Generate monthly reports</p>
          </Link>
        </div>

        {/* Club Information */}
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Club Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-3 text-gray-900 dark:text-white">Staff</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li><strong>President:</strong> Jeff MUHINYUZA</li>
                <li><strong>Manager:</strong> Dreck GATO</li>
                <li><strong>Secretary:</strong> Jeanne KAYITERA</li>
                <li><strong>Captain:</strong> Rico Pie</li>
                <li><strong>Accountant:</strong> Monday Chrito</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3 text-gray-900 dark:text-white">Location</h3>
              <p className="text-gray-600 dark:text-gray-400">
                KAINE FC is located in Kigali City, Nyamirambo sector. We use the sector playground for our matches.
              </p>
              <p className="text-gray-600 dark:text-gray-400 mt-4">
                Our mission is to entertain members, protect against diseases through sports, and maintain a healthy community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
