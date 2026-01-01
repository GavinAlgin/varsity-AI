import Navbar from "./components/Navbar"
import React,{ useEffect, useState } from "react";
import LoadingPage from "./pages/LoadingPage";
import SearchComponent from "./components/SearchComponent";
import ResultsTable from "./components/ResultsComponent";
import universities from "./Backend/data.json"

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [filteredUniversities, setFilteredUniversities] = useState(universities);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);  
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingPage />;
  }

  const handleSearchChange = (searchTerm: string) => {
    setQuery(searchTerm);
    const filtered = universities.filter((university) =>
      university.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUniversities(filtered);
  };
  return (
    <>
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <SearchComponent query={query} onSearchChange={handleSearchChange}/>
      <ResultsTable universities={filteredUniversities} />
    </div>
    </>
  )
}

export default App
