import MovieCard from "./MovieCard";

function Watchlist(props) {
  return (
    <div>
      <h2> Watch list </h2>
      <h3> Movies saved: {props.watchList.length} </h3>
      {props.watchList.map((movie) => {
        return (
          <MovieCard
            movie={movie}
            key={movie.id}
            removeMovie={props.removeMovie}
          />
        );
      })}
    </div>
  );
}

export default Watchlist;
