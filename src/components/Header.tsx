import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Katzenfreunde</h1>
            <p className="text-blue-100 text-lg">Alles über unsere Samtpfoten</p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-4xl">😻</span>
            <span className="text-4xl">🐾</span>
            <span className="text-4xl">🐈</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;