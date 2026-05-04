import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext, AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BubbleBackground } from './components/BubbleBackground';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Matches } from './pages/Matches';
import { Referees } from './pages/Referees';
import { Adversaries } from './pages/Adversaries';
import { Reports } from './pages/Reports';

const PrivateRoute = ({ children }) => {
  const { token } = useContext(AuthContext);
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <div className="relative isolate flex flex-col min-h-screen overflow-hidden bg-gray-50 text-gray-900 transition-colors duration-200 dark:bg-gray-900 dark:text-white">
            <BubbleBackground />
            <Navbar />
            <main className="relative z-10 flex-grow transition-colors duration-200">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                  path="/dashboard"
                  element={
                    <PrivateRoute>
                      <Dashboard />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/matches"
                  element={
                    <PrivateRoute>
                      <Matches />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/referees"
                  element={
                    <PrivateRoute>
                      <Referees />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/adversaries"
                  element={
                    <PrivateRoute>
                      <Adversaries />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/reports"
                  element={
                    <PrivateRoute>
                      <Reports />
                    </PrivateRoute>
                  }
                />
              </Routes>
            </main>
            <Footer />
          </div>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
