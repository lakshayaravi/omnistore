
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "./SearchBar.css";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const location = useLocation();

  // Sync search input with URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQuery(params.get("search") || "");
  }, [location.search]);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(query);
  }

  function handleClear() {
    setQuery("");
    onSearch("");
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
          onClick={handleClear}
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
