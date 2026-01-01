import React, { useState, useEffect } from 'react';
import backgroundImage from '../assets/rb_9181.png';

interface SearchInputProps {
    query: string;
    onSearchChange: (searchTerm: string) => void;
}

const southAfricanUniversities = [
  'University of Cape Town (UCT)',
  'University of the Witwatersrand (Wits)',
  'Stellenbosch University',
  'University of Pretoria',
  'University of KwaZulu-Natal (UKZN)',
  'University of Johannesburg (UJ)',
  'University of South Africa (UNISA)',
  'North-West University (NWU)',
  'Rhodes University',
  'University of the Western Cape (UWC)',
  'University of Stellenbosch Business School',
  'University of the Free State',
  'University of Limpopo',
  // Add more universities as needed
];

const SearchComponent: React.FC<SearchInputProps> = ({ query, onSearchChange }) => {
  const [filteredUniversities, setFilteredUniversities] = useState<string[]>([]);

  useEffect(() => {
    if (query) {
      const filtered = southAfricanUniversities.filter((university) =>
        university.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredUniversities(filtered);
    } else {
      setFilteredUniversities([]);
    }
  }, [query]);

  const handleSelect = (university: string) => {
    onSearchChange(university);
    setFilteredUniversities([]); // Hide suggestions after selection
  };

  return (
    <div className="relative w-full h-[60vh] bg-cover bg-center" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
        <input
          type="text"
          value={query}
          onChange={(e) => onSearchChange(e.target.value)}
          className="px-4 py-2 rounded-md text-black border border-neutral-600 w-[280px]"
          placeholder="Search for South African universities..."
        />
        <button
          onClick={() => onSearchChange(query)}
          className="ml-2 px-6 py-2 bg-black text-white font-semibold hover:text-black rounded-md hover:bg-white">
          Search
        </button>

        {filteredUniversities.length > 0 && (
          <ul className="absolute left-1/2 transform -translate-x-[69%] mt-2 w-[280px] bg-white shadow-lg rounded-md border border-neutral-600 z-10">
            {filteredUniversities.map((university) => (
              <li
                key={university}
                onClick={() => handleSelect(university)}
                className="px-4 py-2 cursor-pointer hover:bg-gray-200"
              >
                {university}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default SearchComponent;
