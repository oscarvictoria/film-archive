import { useState } from "react";

function SearchBar(props) {
  const [searchTerm, setSearchTerm] = useState("");

  function logSearchResult() {
    {
      props.searchMovies(searchTerm);
    }
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Search for a movie..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />
      <button onClick={logSearchResult}> Search </button>
    </div>
  );
}

export default SearchBar;
