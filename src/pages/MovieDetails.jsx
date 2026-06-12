import React from "react";
import { useParams, useNavigate } from "react-router-dom";

import trend1 from "../assets/trend1.webp";
import trend2 from "../assets/trend2.webp";
import trend3 from "../assets/trend3.webp";
import trend4 from "../assets/trend4.webp";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movies = [
    {
      id: 1,
      title: "Squid Game",
      image: trend1,
      year: "2021",
      rating: "8.0/10",
      trailer: "https://www.youtube.com/watch?v=oqxAJKy0ii4",
      description:
        "Hundreds of players accept a strange invitation to compete in children's games."
    },
    {
      id: 2,
      title: "Wednesday",
      image: trend2,
      year: "2022",
      rating: "8.1/10",
      trailer: "https://www.youtube.com/watch?v=Di310WS8zLk",
      description:
        "Wednesday Addams investigates supernatural mysteries."
    },
    {
      id: 3,
      title: "Money Heist",
      image: trend3,
      year: "2017",
      rating: "8.2/10",
      trailer: "https://www.youtube.com/watch?v=_InqQJRqGW4",
      description:
        "A criminal mastermind plans the biggest heist in history."
    },
    {
      id: 4,
      title: "Dark",
      image: trend4,
      year: "2017",
      rating: "8.7/10",
      trailer: "https://www.youtube.com/watch?v=rrwycJ08PSA",
      description:
        "A mysterious time-travel thriller."
    },
    {
      id: 5,
      title: "Stranger Things",
      image: trend1,
      year: "2016",
      rating: "8.6/10",
      trailer: "https://www.youtube.com/watch?v=b9EkMc79ZSU",
      description:
        "Kids uncover supernatural secrets in their town."
    },
    {
      id: 6,
      title: "Breaking Bad",
      image: trend2,
      year: "2008",
      rating: "9.5/10",
      trailer: "https://www.youtube.com/watch?v=HhesaQXLuRY",
      description:
        "A chemistry teacher turns to crime."
    },
    {
      id: 7,
      title: "Narcos",
      image: trend3,
      year: "2015",
      rating: "8.8/10",
      trailer: "https://www.youtube.com/watch?v=xl8zdCY-abw",
      description:
        "The rise of powerful drug cartels."
    },
    {
      id: 8,
      title: "Peaky Blinders",
      image: trend4,
      year: "2013",
      rating: "8.8/10",
      trailer: "https://www.youtube.com/watch?v=oVzVdvGIC7U",
      description:
        "A crime family expands its empire."
    }
  ];

  const movie = movies.find(
    (item) => item.id === Number(id)
  );

  const addToMyList = () => {
    const userEmail =
      localStorage.getItem("userEmail");

    const myList =
      JSON.parse(
        localStorage.getItem(`${userEmail}_myList`)
      ) || [];

    const alreadyExists = myList.some(
      (item) => item.id === movie.id
    );

    if (alreadyExists) {
      alert("Movie already in My List");
      return;
    }

    myList.push(movie);

    localStorage.setItem(
      `${userEmail}_myList`,
      JSON.stringify(myList)
    );

    alert("Added To My List");
  };

  if (!movie) {
    return (
      <div className="bg-black min-h-screen text-white flex justify-center items-center">
        Movie Not Found
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white p-10">
      <button
        onClick={() => navigate("/browse")}
        className="bg-red-600 px-4 py-2 rounded mb-8"
      >
        Back
      </button>

      <div className="flex flex-col md:flex-row gap-10">
        <img
          src={movie.image}
          alt={movie.title}
          className="w-80 rounded-lg"
        />

        <div>
          <h1 className="text-5xl font-bold mb-4">
            {movie.title}
          </h1>

          <p className="text-gray-400 mb-2">
            Year: {movie.year}
          </p>

          <p className="text-yellow-400 mb-5">
            Rating: {movie.rating}
          </p>

          <p className="text-gray-300 mb-8">
            {movie.description}
          </p>

          <div className="flex gap-4">
            <button
              onClick={addToMyList}
              className="bg-red-600 px-6 py-3 rounded"
            >
              Add To My List
            </button>

            <a
              href={movie.trailer}
              target="_blank"
              rel="noreferrer"
              className="bg-white text-black px-6 py-3 rounded"
            >
              Watch Trailer
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;