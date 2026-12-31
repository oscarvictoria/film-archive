import { useState } from "react";
import "./App.css";
import SearchBar from "./componets/SearchBar";
import Results from "./componets/Results";
import Watchlist from "./componets/Watchlist";

function App() {
  const [watchList, setWatchList] = useState([]);

  function addMovie(movie) {
    const isDuplicate = watchList.some((film) => {
      return film.id === movie.id;
    });

    if (isDuplicate) {
      return watchList;
    } else {
      setWatchList((prev) => [...prev, movie]);
    }
  }

  function removeMovie(movie) {
    setWatchList((prev) =>
      prev.filter((film) => {
        return film.id !== movie.id;
      }),
    );
  }

  const movies = [
    {
      id: 1,
      title: "Interstellar",
      rating: 8.7,
      releaseDate: " 2014-11-07",
    },
    {
      id: 2,
      title: "Her",
      rating: 8.0,
      releaseDate: "2013-12-18",
    },
    {
      id: 3,
      title: "Lost in Translation",
      rating: 7.7,
      releaseDate: "2003-09-12",
    },
  ];

  return (
    <div>
      <h1> FilmArchive </h1>
      <SearchBar />
      <Results movies={movies} addMovie={addMovie} />
      <Watchlist watchList={watchList} removeMovie={removeMovie} />
    </div>
  );
}

export default App;
