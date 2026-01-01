import React, { useState } from 'react';

// Define the university type
interface University {
  id: number;
  name: string;
  location: string;
  ranking: number;
  programs: string[];
  description: string;
  faculty: string; 
  financial: string;
  contactDetails: string; 
  boarding: string;
  deadlines: string;
  logo: string;
}

interface ResultsTableProps {
  universities: University[];
}

const ResultsTable: React.FC<ResultsTableProps> = ({ universities }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleDropdownToggle = () => {
    setDropdownOpen(!dropdownOpen);
  };
  return (
    <div className='ml-1 mt-8 h-[60vh] p-6'>
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
        <thead>
          <tr>
            <th className="px-4 py-2 text-left text-gray-400 font-semibold">Select</th>
            <th className="px-4 py-2 text-left text-gray-400 font-semibold">Institute Name</th>
            <th className="px-4 py-2 text-left text-gray-400 font-semibold">Campus Locations</th>
            <th className="px-4 py-2 text-left text-gray-400 font-semibold">Funding Opportunities</th>
            <th className="px-4 py-2 text-left text-gray-400 font-semibold">Contact Details</th>
            <th className="px-4 py-2 text-left text-gray-400 font-semibold">Accommodation</th>
            <th className="px-4 py-2 text-left text-gray-400 font-semibold">Deadlines</th>
          </tr>
        </thead>
        <tbody>
          {universities.map((universities) => (
            <tr
              key={universities.id}
              className={`border-b border-gray-200 ${selected === universities.id ? "bg-blue-50" : ""}`}
            >
              <td className="p-4">
                <input
                  type="checkbox"
                  checked={selected === universities.id}
                  onChange={() => setSelected(selected === universities.id ? null : universities.id)} 
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
              </td>

              <td className="p-4 flex items-center">
                <img
                  src={universities.logo}
                  alt={`img profile`}
                  width={50}
                  height={50}
                  className="rounded-full mr-2"
                />
                <a href="#" className="flex-col ml-4">
                  <span className="text-blue-600 font-medium cursor-pointer">
                    {universities.name}
                  </span>
                  <p className="text-[12px] font-semibold text-gray-500 mt-2">{universities.faculty}</p>
                </a>
              </td>

              <td className="p-4">
                <div className="flex-col ml-4">
                  <a href="#" className="font-medium text-gray-500 text-sm">
                    {universities.location} 
                  </a>
                </div>
              </td>

              <td className="p-4 text-gray-600 text-sm">
                {universities.financial}
                <a href="#" className="text-blue-600 hover:underline">
                  https://uct.ac.za/article/2023-12-10-funding-opportunities-01
                </a>
                <br />
                <a href="#" className="text-blue-600 hover:underline">nsfas.org.za</a>
              </td>

              <td className="p-4 text-gray-600">
                <span>{universities.contactDetails}</span> 
                <br />
                <a href="#" className="text-blue-500">www.uct.ac.za</a>
              </td>

              <td className="p-4 text-gray-600">{universities.boarding}</td>
              <td className="p-4 text-gray-600">{universities.deadlines}</td>
              <td className="p-4 text-gray-600">
                <button className="text-gray-400 hover:text-gray-600" onClick={handleDropdownToggle}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={24} height={24} color={"#000000"} fill={"none"}>
                    <path d="M13.5 4.5C13.5 3.67157 12.8284 3 12 3C11.1716 3 10.5 3.67157 10.5 4.5C10.5 5.32843 11.1716 6 12 6C12.8284 6 13.5 5.32843 13.5 4.5Z" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M13.5 12C13.5 11.1716 12.8284 10.5 12 10.5C11.1716 10.5 10.5 11.1716 10.5 12C10.5 12.8284 11.1716 13.5 12 13.5C12.8284 13.5 13.5 12.8284 13.5 12Z" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M13.5 19.5C13.5 18.6716 12.8284 18 12 18C11.1716 18 10.5 18.6716 10.5 19.5C10.5 20.3284 11.1716 21 12 21C12.8284 21 13.5 20.3284 13.5 19.5Z" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
                {dropdownOpen && (
                    <div className="absolute top-full right-0 bg-white border border-gray-200 rounded-lg shadow-sm p-4 w-48">
                      <ul>
                        <li className="py-2 hover:bg-gray-100">
                          <a href="#" className="text-gray-600 hover:text-gray-800">
                            AI Apply
                          </a>
                        </li>
                        <li className="py-2 hover:bg-gray-100">
                          <a href="#" className="text-gray-600 hover:text-gray-800">
                            Report
                          </a>
                        </li>
                        <li className="py-2 hover:bg-gray-100">
                          <a href="#" className="text-gray-600 hover:text-gray-800">
                            View Details
                          </a>
                        </li>
                      </ul>
                    </div>
                  )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
  );
};

export default ResultsTable;
