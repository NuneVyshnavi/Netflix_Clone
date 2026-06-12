import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyList() {
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);

  const userEmail = localStorage.getItem("userEmail");

  useEffect(() => {
    const savedMovies =
      JSON.parse(
        localStorage.getItem(`${userEmail}_myList`)
      ) || [];

    setMovies(savedMovies);
  }, [userEmail]);

  const removeMovie = (id) => {
    const updatedMovies = movies.filter(
      (movie) => movie.id !== id
    );

    setMovies(updatedMovies);

    localStorage.setItem(
      `${userEmail}_myList`,
      JSON.stringify(updatedMovies)
    );
  };

  return (
    <div className="bg-black min-h-screen text-white p-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          My List
        </h1>

        <button
          onClick={() => navigate("/browse")}
          className="bg-red-600 px-4 py-2 rounded"
        >
          Back
        </button>
      </div>

      {movies.length === 0 ? (
        <p className="text-xl">
          No movies added yet.
        </p>
      ) : (
        <div className="space-y-4">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="bg-gray-900 p-4 rounded flex justify-between items-center"
            >
              <h2 className="text-xl">
                {movie.title}
              </h2>

              <button
                onClick={() => removeMovie(movie.id)}
                className="bg-red-600 px-4 py-2 rounded"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyList;