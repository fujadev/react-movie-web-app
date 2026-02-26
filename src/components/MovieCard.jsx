import React from "react";

const MovieCard = ({
  item: { title, vote_average, overview, release_date, poster_path, original_language },
}) => {
  return (
    <div className="shadow-lg rounded-lg overflow-hidden max-w-xs m-4 hover:scale-105 transform transition duration-300">
      <img
        className="w-full object-cover"
        src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` : '/no-movie.png'}
        alt={title}
      />
      <div className="pt-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{title}</h2>
        <div className="flex items-center gap-1">
        <p className="text-sm text-gray-700 dark:text-gray-300">⭐ {vote_average.toFixed(1)}</p>
        <p className="text-sm text-gray-700 dark:text-gray-300 uppercase">{original_language}</p>
        <p className="text-sm text-gray-700 dark:text-gray-300">{release_date.split('-')[0]}</p>
        {/* <p className="text-sm text-gray-800 dark:text-gray-200">
          {overview.length > 100 ? overview.slice(0, 100) + "..." : overview}
        </p> */}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;