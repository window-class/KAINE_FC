import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const { theme, color, toggleTheme, setColorTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getColorClass = () => {
    if (color === 'red_plus') return 'bg-red-600';
    if (color === 'greenland') return 'bg-green-600';
    return 'bg-blue-600';
  };

  return (
    <nav className={`relative z-10 ${getColorClass()} shadow-lg`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-white font-bold text-2xl flex items-center gap-2">
              ⚽ KAINE FC
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {user && (
              <>
                <Link to="/dashboard" className="text-white hover:bg-opacity-80 px-3 py-2 rounded transition">
                  Dashboard
                </Link>
                <Link to="/matches" className="text-white hover:bg-opacity-80 px-3 py-2 rounded transition">
                  Matches
                </Link>
                <Link to="/referees" className="text-white hover:bg-opacity-80 px-3 py-2 rounded transition">
                  Referees
                </Link>
                <Link to="/adversaries" className="text-white hover:bg-opacity-80 px-3 py-2 rounded transition">
                  Adversaries
                </Link>
                <Link to="/reports" className="text-white hover:bg-opacity-80 px-3 py-2 rounded transition">
                  Reports
                </Link>
              </>
            )}
          </div>

          {/* Theme & Color Controls */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="text-white p-2 rounded hover:bg-opacity-80 transition"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            <div className="flex gap-2">
              <button
                onClick={() => setColorTheme('light')}
                className="w-6 h-6 bg-blue-600 rounded-full border-2 border-white"
                title="Blue theme"
              ></button>
              <button
                onClick={() => setColorTheme('red_plus')}
                className="w-6 h-6 bg-red-600 rounded-full border-2 border-white"
                title="Red theme"
              ></button>
              <button
                onClick={() => setColorTheme('greenland')}
                className="w-6 h-6 bg-green-600 rounded-full border-2 border-white"
                title="Green theme"
              ></button>
            </div>

            {user ? (
              <>
                <span className="text-white">{user.u_Name}</span>
                <button
                  onClick={handleLogout}
                  className="text-white bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-white hover:bg-opacity-80 px-3 py-2 rounded transition">
                  Login
                </Link>
                <Link to="/register" className="text-white bg-opacity-80 px-3 py-2 rounded transition">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="text-white p-2 rounded"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 rounded focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            {user && (
              <>
                <Link to="/dashboard" className="text-white block px-3 py-2 rounded hover:bg-opacity-80">
                  Dashboard
                </Link>
                <Link to="/matches" className="text-white block px-3 py-2 rounded hover:bg-opacity-80">
                  Matches
                </Link>
                <Link to="/referees" className="text-white block px-3 py-2 rounded hover:bg-opacity-80">
                  Referees
                </Link>
                <Link to="/adversaries" className="text-white block px-3 py-2 rounded hover:bg-opacity-80">
                  Adversaries
                </Link>
                <Link to="/reports" className="text-white block px-3 py-2 rounded hover:bg-opacity-80">
                  Reports
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left text-white bg-red-600 px-3 py-2 rounded mt-2"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};
