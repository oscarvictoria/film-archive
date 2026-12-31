function MovieCard(props) {
  return (
    <div>
      <h2>
        {props.movie.title}{" "}
        {props.addMovie && (
          <button onClick={() => props.addMovie(props.movie)}>
            {" "}
            Add to Watchlist
          </button>
        )}
        {props.removeMovie && (
          <button onClick={() => props.removeMovie(props.movie)}>
            {" "}
            Remove{" "}
          </button>
        )}
      </h2>
      <h3> {props.movie.rating}</h3>
      <h3>{props.movie.releaseDate}</h3>
    </div>
  );
}

export default MovieCard;
