
import { useEffect, useMemo, useState } from "react";
import {
  useLocation,
  useNavigate,
  useSearchParams
} from "react-router-dom";

import CategoryFilter from "../components/CategoryFilter";
import ProductGrid from "../components/ProductGrid";
import { useCart } from "../context/CartContext";

import "./Home.css";

function Home({
  products = [],
  loading = false,
  error = ""
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchText, setSearchText] = useState("");

  const { addToCart } = useCart();

  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get("search") || "";

  // Sync local search with global header search
  useEffect(() => {
    setSearchText(searchQuery);
  }, [searchQuery]);

  // Get categories from API products
  const categories = useMemo(() => {
    return [...new Set(
      products.map((product) => product.category).filter(Boolean)
    )].sort();
  }, [products]);

  // Handle navigation scrolling
  useEffect(() => {
    const sectionId = location.state?.scrollTo;

    if (!sectionId) return;

    const timer = setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      navigate("/", {
        replace: true,
        state: null
      });
    }, 350);

    return () => clearTimeout(timer);
  }, [location.state, navigate]);

  // Filter products by category
  function handleCategoryChange(category) {
    setSelectedCategory(category);
  }

  // Filter products by search and category
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.category === selectedCategory;

      const searchValue = searchText.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        `${product.title} ${product.category} ${product.brand || ""}`
          .toLowerCase()
          .includes(searchValue);

      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchText]);

  // Scroll to collection
  function handleExplore() {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  return (
    <div className="store-page">
      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <span className="hero-label">
              THE WORLD OF SHOPPING
            </span>

            <h1>
              Discover more.
              <br />
              <span>Live beautifully.</span>
            </h1>

            <p>
              Explore a curated collection of products
              from around the world, all in one place.
            </p>

            <button
              className="hero-button"
              onClick={handleExplore}
            >
              Explore Collection <span>→</span>
            </button>
          </div>

          <div className="hero-decoration">
            <div className="hero-circle">
              <span>O</span>
            </div>

            <div className="hero-caption">
              <span>OMNISTORE</span>
              <small>Discover your world</small>
            </div>
          </div>
        </section>

        <section className="collection-section" id="products">
          <div className="section-heading">
            <div>
              <span className="section-label">
                EXPLORE THE COLLECTION
              </span>

              <h2>
                {searchText
                  ? `Results for "${searchText}"`
                  : "Find your next favourite."}
              </h2>
            </div>

            <p>
              Carefully discovered. Beautifully presented.
            </p>
          </div>

          {/* Live product search */}
          <div className="collection-search">
            <input
              type="search"
              placeholder="Search products by title..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              aria-label="Filter products by title"
            />

            {searchText && (
              <button
                type="button"
                onClick={() => setSearchText("")}
                aria-label="Clear product filter"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category filter */}
          <div id="categories">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
            />
          </div>

          {/* Product grid */}
          <ProductGrid
            products={filteredProducts}
            loading={loading}
            error={error}
            onAddToCart={addToCart}
          />

          {!loading && !error && filteredProducts.length === 0 && (
            <p className="no-products-message">
              No products found. Try another search or category.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

export default Home;
