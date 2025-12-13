import React, { useState, useEffect } from 'react';

const CatFacts: React.FC = () => {
  const [fact, setFact] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  const fetchCatFact = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://catfact.ninja/fact');
      const data = await response.json();
      setFact(data.fact);
    } catch (error) {
      setFact('Katzen schlafen durchschnittlich 12-16 Stunden am Tag.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCatFact();
  }, []);

  return (
    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 shadow-md">
      <div className="flex items-center mb-4">
        <div className="bg-purple-100 p-3 rounded-full mr-4">
          <span className="text-2xl">🐱</span>
        </div>
        <h3 className="text-xl font-bold text-gray-800">Wusstest du schon?</h3>
      </div>
      
      {loading ? (
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      ) : (
        <p className="text-gray-700 mb-4 italic">"{fact}"</p>
      )}
      
      <button
        onClick={fetchCatFact}
        className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300 flex items-center"
      >
        <span className="mr-2">Neue Info</span>
        <span>↻</span>
      </button>
    </div>
  );
};

export default CatFacts;