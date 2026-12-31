function MovieCard(props) {
  return (
    <div>
      <h2>
        {props.movie.title}{" "}
        <button onClick={() => props.addMovie(props.movie)}>
          {" "}
          Add to Watchlist
        </button>{" "}
      </h2>
      <h3> {props.movie.rating}</h3>
      <h3>{props.movie.releaseDate}</h3>
    </div>
  );
}

export default MovieCard;
