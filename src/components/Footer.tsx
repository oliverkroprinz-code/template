import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-lg mb-2">🐾 Made with love for cats 🐾</p>
          <p className="text-gray-400">
            Diese Seite zeigt Informationen über Katzen in einer Pflegestelle.
            Alle Katzen sind vermittelbar.
          </p>
          <div className="mt-4 pt-4 border-t border-gray-700 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Katzenfreunde e.V. | Alle Rechte vorbehalten</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;