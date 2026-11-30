
import { useState } from "react";
import "./SearchBar.css";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(query);
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <span className="search-icon">⌕</span>

      <input
        type="search"
        placeholder="Search any product..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="Search products"
      />

      {query && (
        <button
          type="button"
          className="clear-search"
          onClick={() => {
            setQuery("");
            onSearch("");
          }}
          aria-label="Clear search"
        >
          ×
        </button>
      )}

      <button type="submit" className="search-submit">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
