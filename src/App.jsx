import React, { useState, useEffect } from "react";
import MovieCard from "./components/MovieCard";
import Search from "./components/Search";
import { useDebounce } from "react-use";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMBD_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    authorization: `Bearer ${API_KEY}`,
  },
};

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [debounceSetSearchTerm, setDebounceSetSearchTerm] = useState('');

    useDebounce(() => 
    setDebounceSetSearchTerm(searchTerm), 500
  ,[searchTerm])

  const fetchMovies = async (query= '') => {
    try {
      setIsLoading(true);
      const endpoint =  query ?  
      `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
      :`${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);
      if (!response) return;

      const data = await response.json();
      console.log(data?.results[5].poster_path);
      setMovies(data?.results);
    } catch (error) {
      console.log(`Error fetching movies: ${error}`);
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(debounceSetSearchTerm);
  }, [debounceSetSearchTerm]);

  return (
    <main className={darkMode ? "dark" : ""}>
      <div className="w-full bg-gray-100 dark:bg-gray-900 min-h-screen transition-colors duration-500">
        <div className="wrapper max-w-7xl mx-auto px-4 py-8">
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-4 py-2 bg-gray-800 dark:bg-gray-100 text-white dark:text-gray-900 rounded-lg transition"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>

          <div className="flex justify-around mb-6">
            <img
              className="w-[200px] object-cover "
              src={`https://image.tmdb.org/t/p/w500/${movies[5]?.poster_path}`}
            />
            <img
              className="w-[200px] object-cover"
              src={`https://image.tmdb.org/t/p/w500/${movies[2]?.poster_path}`}
            />
            <img
              className="w-[200px] object-cover"
              src={`https://image.tmdb.org/t/p/w500/${movies[10]?.poster_path}`}
            />
          </div>

          <header>
            <h1 className="text-3xl text-center font-bold mb-4 text-gray-900 dark:text-white">
              Find{" "}
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 bg-clip-text text-transparent">
                Movies
              </span>{" "}
              You'll Enjoy Without the Hassle
            </h1>
            <div className="mx-auto w-full max-w-md">
              <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </div>
          </header>
          <div>
            <h1 className="font-bold text-xl text-gray-900 dark:text-white mt-6">
              Movie List
            </h1>
            {errorMessage && <p className="text-red-500">{errorMessage}</p>}

            {!isLoading ? (
              <div>
                <div className="flex flex-wrap justify-between mt-4">
                  {movies.map((item) => (
                    <MovieCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-gray-900 dark:text-white">Loading...</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default App;
