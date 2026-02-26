import React from 'react'
import SearchIcon from '../assets/SearchIcon'

const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="flex items-center bg-white dark:bg-gray-700 rounded-lg px-3 py-2 w-full max-w-md shadow-md">
      <SearchIcon className="w-6 h-6 text-gray-500 dark:text-gray-300 mr-2" />
      <input
        type="text"
        placeholder="Search through movies"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        className="w-full bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-300"
      />
    </div>
  )
}

export default Search