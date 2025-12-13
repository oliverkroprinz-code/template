import React from 'react';

interface CatCardProps {
  name: string;
  age: number;
  breed: string;
  description: string;
  imageUrl: string;
  personality: string[];
}

const CatCard: React.FC<CatCardProps> = ({
  name,
  age,
  breed,
  description,
  imageUrl,
  personality
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="h-48 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-2xl font-bold text-gray-800">{name}</h3>
          <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
            {age} {age === 1 ? 'Jahr' : 'Jahre'}
          </span>
        </div>
        
        <div className="mb-4">
          <span className="inline-block bg-gray-100 text-gray-700 text-sm font-medium px-3 py-1 rounded-full mr-2">
            {breed}
          </span>
        </div>
        
        <p className="text-gray-600 mb-4">{description}</p>
        
        <div className="border-t pt-4">
          <h4 className="font-semibold text-gray-700 mb-2">Persönlichkeit:</h4>
          <div className="flex flex-wrap gap-2">
            {personality.map((trait, index) => (
              <span 
                key={index}
                className="bg-orange-50 text-orange-700 text-xs font-medium px-3 py-1 rounded-full"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CatCard;