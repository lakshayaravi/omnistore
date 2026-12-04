
import "./CategoryFilter.css";

function formatCategory(category) {
  return category
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function CategoryFilter({
  categories = [],
  selectedCategory,
  onCategoryChange
}) {
  const uniqueCategories = [...new Set(categories)];

  return (
    <nav className="category-filter" aria-label="Product categories">
      <button
        type="button"
        className={`category-btn ${
          selectedCategory === "all" ? "active" : ""
        }`}
        onClick={() => onCategoryChange("all")}
        aria-pressed={selectedCategory === "all"}
      >
        All Products
      </button>

      {uniqueCategories.map((category) => (
        <button
          type="button"
          key={category}
          className={`category-btn ${
            selectedCategory === category ? "active" : ""
          }`}
          onClick={() => onCategoryChange(category)}
          aria-pressed={selectedCategory === category}
        >
          {formatCategory(category)}
        </button>
      ))}
    </nav>
  );
}

export default CategoryFilter;
