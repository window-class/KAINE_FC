import React from 'react';

export const Footer = () => {
  return (
    <footer className="relative z-10 bg-gray-900 dark:bg-gray-950 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Club Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">KAINE FC</h3>
            <p className="text-gray-400">
              Junior football club located in Kigali City, Nyamirambo sector, dedicated to sports, health, and community service.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">External Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="https://www.ferwafa.rw" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
                  FERWAFA
                </a>
              </li>
              <li>
                <a href="https://www.fifa.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
                  FIFA
                </a>
              </li>
              <li>
                <a href="https://www.moh.gov.rw" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
                  MINISANTE
                </a>
              </li>
            </ul>
          </div>

          {/* Staff */}
          <div>
            <h3 className="text-lg font-bold mb-4">Club Staff</h3>
            <ul className="space-y-1 text-sm text-gray-400">
              <li>President: Jeff MUHINYUZA</li>
              <li>Manager: Dreck GATO</li>
              <li>Secretary: Jeanne KAYITERA</li>
              <li>Captain: Rico Pie</li>
              <li>Accountant: Monday Chrito</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2026 KAINE FC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
