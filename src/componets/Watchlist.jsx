function Watchlist(props) {
  return (
    <div>
      <h2> Watch list </h2>
      <h3> Movies saved: {props.watchList.length} </h3>
    </div>
  );
}

export default Watchlist;
