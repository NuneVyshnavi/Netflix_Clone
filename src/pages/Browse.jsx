import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

import trend1 from "../assets/trend1.webp";
import trend2 from "../assets/trend2.webp";
import trend3 from "../assets/trend3.webp";
import trend4 from "../assets/trend4.webp";

function Browse() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const movies = [
    {
      id: 1,
      title: "Squid Game",
      image: trend1,
    },
    {
      id: 2,
      title: "Wednesday",
      image: trend2,
    },
    {
      id: 3,
      title: "Money Heist",
      image: trend3,
    },
    {
      id: 4,
      title: "Dark",
      image: trend4,
    },
    {
      id: 5,
      title: "Stranger Things",
      image: trend1,
    },
    {
      id: 6,
      title: "Breaking Bad",
      image: trend2,
    },
    {
      id: 7,
      title: "Narcos",
      image: trend3,
    },
    {
      id: 8,
      title: "Peaky Blinders",
      image: trend4,
    },
  ];

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogout = async () => {
    try {
      await signOut(auth);

      localStorage.removeItem("userEmail");

      alert("Logged Out Successfully");

      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="bg-black min-h-screen text-white">
      
      {/* Navbar */}
      <div className="flex justify-between items-center px-10 py-5 border-b border-gray-800">
        <h1
          onClick={() => navigate("/browse")}
          className="text-red-600 text-4xl font-bold cursor-pointer"
        >
          NETFLIX
        </h1>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/mylist")}
            className="bg-gray-700 px-4 py-2 rounded"
          >
            My List
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-600 px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-10 py-8">
        <h2 className="text-3xl font-bold mb-5">
          Browse Movies
        </h2>

        <input
          type="text"
          placeholder="Search Movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-600 bg-gray-900 p-3 rounded mb-8"
        />

        <div className="flex flex-wrap gap-6">
          {filteredMovies.map((movie) => (
            <Link
              key={movie.id}
              to={`/movie/${movie.id}`}
              className="w-52"
            >
              <img
                src={movie.image}
                alt={movie.title}
                className="rounded-lg hover:scale-105 duration-300"
              />

              <p className="mt-2 text-center font-semibold">
                {movie.title}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Browse;