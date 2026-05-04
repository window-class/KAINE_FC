import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export const Home = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/90 via-white/90 to-green-50/90 dark:from-gray-800/90 dark:via-gray-900/90 dark:to-gray-800/90">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            ⚽ KAINE FC
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Management System for Junior Football Club
          </p>
          <p className="text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            Manage matches, referees, and adversaries. Generate monthly reports. All in one place.
          </p>

          <div className="flex justify-center gap-4">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold transition transform hover:scale-105"
                >
                  Go to Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold transition transform hover:scale-105"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-bold transition transform hover:scale-105"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white/90 dark:bg-gray-800/90 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Features
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">⚽</div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Match Management</h3>
              <p className="text-gray-600 dark:text-gray-400">Create, update, and manage all club matches</p>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-4">🏅</div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Referee Database</h3>
              <p className="text-gray-600 dark:text-gray-400">Keep track of all match referees</p>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Adversaries</h3>
              <p className="text-gray-600 dark:text-gray-400">Manage opponent teams</p>
            </div>

            <div className="text-center">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Reports</h3>
              <p className="text-gray-600 dark:text-gray-400">Generate monthly activity reports</p>
            </div>
          </div>
        </div>
      </section>

      {/* Club Info Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-6">About KAINE FC</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-3">Mission</h3>
              <p className="opacity-90">
                Located in Kigali City, Nyamirambo sector, KAINE FC is dedicated to entertaining members,
                protecting against diseases like obesity and diabetes through sports, and maintaining a healthy community.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Staff</h3>
              <ul className="space-y-1 opacity-90">
                <li>President: Jeff MUHINYUZA</li>
                <li>Manager: Dreck GATO</li>
                <li>Secretary: Jeanne KAYITERA</li>
                <li>Captain: Rico Pie</li>
                <li>Accountant: Monday Chrito</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
