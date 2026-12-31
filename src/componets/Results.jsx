import MovieCard from "./MovieCard";

function Results(props) {
  return (
    <div>
      <h1> Results </h1>
      {props.movies.map((movie) => {
        return (
          <MovieCard movie={movie} key={movie.id} addMovie={props.addMovie} />
        );
      })}
    </div>
  );
}

export default Results;
