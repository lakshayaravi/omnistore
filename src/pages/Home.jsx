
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

const categoryShowcase = [
  {
    title: "Beauty & Care",
    subtitle: "EVERYDAY ESSENTIALS",
    categoryMatches: ["beauty", "skin-care", "fragrances"],
    className: "category-beauty",
    symbol: "✿"
  },
  {
    title: "Technology",
    subtitle: "SMARTER EVERYDAY",
    categoryMatches: ["smartphones", "laptops", "tablets", "mobile-accessories"],
    className: "category-tech",
    symbol: "⌘"
  },
  {
    title: "Home & Living",
    subtitle: "MAKE YOUR SPACE YOURS",
    categoryMatches: ["furniture", "home-decoration", "kitchen-accessories"],
    className: "category-home",
    symbol: "⌂"
  },
  {
    title: "Fashion",
    subtitle: "FIND YOUR EVERYDAY STYLE",
    categoryMatches: ["tops", "mens-shirts", "womens-dresses", "mens-shoes", "womens-shoes"],
    className: "category-fashion",
    symbol: "✧"
  }
];

function Home({ products = [], loading = false, error = "" }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchText, setSearchText] = useState("");

  const { addToCart } = useCart();

  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get("search") || "";

  useEffect(() => {
    setSearchText(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const sectionId = location.state?.scrollTo;

    if (!sectionId) return;

    const timer = setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      navigate("/", { replace: true, state: null });
    }, 350);

    return () => clearTimeout(timer);
  }, [location.state, navigate]);

  const categories = useMemo(() => {
    return [
      ...new Set(
        products
          .map((product) => product.category)
          .filter(Boolean)
      )
    ].sort();
  }, [products]);

  const availableShowcaseCategories = useMemo(() => {
    return categoryShowcase
      .map((item) => {
        const matchedCategories = categories.filter((category) =>
          item.categoryMatches.includes(category.toLowerCase())
        );

        return {
          ...item,
          matchedCategories
        };
      })
      .filter((item) => item.matchedCategories.length > 0);
  }, [categories]);

  const filteredProducts = useMemo(() => {
    const searchValue = searchText.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.category === selectedCategory;

      const searchableText = [
        product.title,
        product.category,
        product.brand,
        product.description
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !searchValue || searchableText.includes(searchValue);

      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchText]);

  const featuredProducts = useMemo(() => {
    return products.slice(0, 3);
  }, [products]);

  function scrollToProducts() {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  function handleCategoryClick(category) {
    setSelectedCategory(category);
    scrollToProducts();
  }

  function handleClearSearch() {
    setSearchText("");
    navigate("/", { replace: true });
  }

  function handleResetFilters() {
    setSearchText("");
    setSelectedCategory("all");
    navigate("/", { replace: true });
  }

  return (
    <div className="store-page">

      {/* HERO SECTION */}

      <section className="market-hero" id="home">
        <div className="hero-background-shape hero-shape-one" />
        <div className="hero-background-shape hero-shape-two" />

        <div className="hero-content">
          <div className="hero-announcement">
            <span className="announcement-dot" />
            YOUR ONE-STOP SHOPPING DESTINATION
          </div>

          <h1>
            Everything you love.
            <br />
            <span>All in one place.</span>
          </h1>

          <p>
            Explore everyday essentials, discover exciting products
            and find something you'll love. Your next great find
            starts here.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              onClick={scrollToProducts}
              className="hero-button"
            >
              Start Shopping <span>→</span>
            </button>

            <span className="hero-note">
              Discover your next favourite
            </span>
          </div>

          <div className="hero-stats">
            <div>
              <strong>{products.length}+</strong>
              <span>Products available</span>
            </div>

            <div className="hero-stat-divider" />

            <div>
              <strong>{categories.length}</strong>
              <span>Categories to explore</span>
            </div>
          </div>
        </div>

        <div className="hero-showcase">
          <div className="showcase-ring showcase-ring-one" />
          <div className="showcase-ring showcase-ring-two" />

          <div className="showcase-main-card">
            {featuredProducts[0]?.thumbnail ? (
              <img
                src={featuredProducts[0].thumbnail}
                alt={featuredProducts[0].title}
              />
            ) : (
              <div className="showcase-placeholder">O</div>
            )}

            <div className="showcase-product-label">
              <span>FEATURED DISCOVERY</span>
              <strong>
                {featuredProducts[0]?.title || "Explore something new"}
              </strong>
            </div>
          </div>

          <div className="showcase-floating-card floating-top">
            <span className="floating-icon">✦</span>
            <div>
              <strong>Explore more</strong>
              <small>Find your favourites</small>
            </div>
          </div>

          <div className="showcase-floating-card floating-bottom">
            <span className="floating-icon">♡</span>
            <div>
              <strong>Your next find</strong>
              <small>Just a click away</small>
            </div>
          </div>

          {featuredProducts[1]?.thumbnail && (
            <div className="showcase-small-product">
              <img
                src={featuredProducts[1].thumbnail}
                alt={featuredProducts[1].title}
              />
            </div>
          )}
        </div>
      </section>

      {/* SHOPPING BENEFITS */}

      <section className="benefits-strip" aria-label="Shopping benefits">
        <div className="benefit-item">
          <span>🚚</span>
          <div>
            <strong>Convenient Shopping</strong>
            <small>Browse from anywhere</small>
          </div>
        </div>

        <div className="benefit-item">
          <span>🔒</span>
          <div>
            <strong>Secure Experience</strong>
            <small>Shop with confidence</small>
          </div>
        </div>

        <div className="benefit-item">
          <span>✦</span>
          <div>
            <strong>Curated Finds</strong>
            <small>Discover new favourites</small>
          </div>
        </div>

        <div className="benefit-item">
          <span>♡</span>
          <div>
            <strong>Your Wishlist</strong>
            <small>Save what you love</small>
          </div>
        </div>
      </section>

      {/* CATEGORY DISCOVERY */}

      <section className="category-discovery" id="categories">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">EXPLORE OMNISTORE</span>
            <h2>Shop by category<span>.</span></h2>
            <p>
              Browse collections and find exactly what you're looking for.
            </p>
          </div>

          <button
            type="button"
            className="text-link"
            onClick={() => handleCategoryClick("all")}
          >
            View all products →
          </button>
        </div>

        <div className="category-discovery-grid">
          <button
            type="button"
            className="category-tile category-all"
            onClick={() => handleCategoryClick("all")}
          >
            <span className="category-symbol">✦</span>
            <div>
              <small>THE COMPLETE COLLECTION</small>
              <h3>Explore All</h3>
              <span>Discover everything →</span>
            </div>
          </button>

          {availableShowcaseCategories.map((item) => (
            <button
              type="button"
              key={item.title}
              className={`category-tile ${item.className}`}
              onClick={() => handleCategoryClick(item.matchedCategories[0])}
            >
              <span className="category-symbol">{item.symbol}</span>
              <div>
                <small>{item.subtitle}</small>
                <h3>{item.title}</h3>
                <span>Explore collection →</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* PROMOTIONAL BANNER */}

      <section className="promo-banner">
        <div className="promo-content">
          <span>THE OMNISTORE COLLECTION</span>
          <h2>
            Discover more.
            <br />
            Shop your way.
          </h2>
          <p>
            From everyday essentials to exciting discoveries,
            find products that fit your world.
          </p>

          <button type="button" onClick={scrollToProducts}>
            Explore products →
          </button>
        </div>

        <div className="promo-decoration" aria-hidden="true">
          <div className="promo-circle">O</div>
          <span>OMNISTORE</span>
        </div>
      </section>

      {/* PRODUCT COLLECTION */}

      <section className="collection-section" id="products">
        <div className="section-heading product-heading">
          <div>
            <span className="section-eyebrow">THE OMNISTORE COLLECTION</span>

            <h2>
              {searchText
                ? `Results for "${searchText}"`
                : selectedCategory !== "all"
                  ? selectedCategory.replace(/-/g, " ")
                  : "Find your next favourite."}
            </h2>

            <p>
              Explore products and discover something worth adding to your cart.
            </p>
          </div>

          {!loading && !error && (
            <span className="product-count">
              {filteredProducts.length} PRODUCTS
            </span>
          )}
        </div>

        <div className="collection-search">
          <span aria-hidden="true">⌕</span>

          <input
            type="search"
            placeholder="Search products, brands and more..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            aria-label="Search products"
          />

          {searchText && (
            <button
              type="button"
              onClick={handleClearSearch}
              aria-label="Clear product search"
            >
              Clear
            </button>
          )}
        </div>

        <div className="category-filter-wrapper">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        <ProductGrid
          products={filteredProducts}
          loading={loading}
          error={error}
          onAddToCart={addToCart}
        />

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="no-products-message">
            <span>⌕</span>
            <h3>No products found</h3>
            <p>
              Try a different search term or choose another category.
            </p>

            <button type="button" onClick={handleResetFilters}>
              View all products
            </button>
          </div>
        )}
      </section>

      {/* FINAL DISCOVERY BANNER */}

      <section className="final-discovery">
        <div>
          <span>YOUR NEXT FAVOURITE IS WAITING</span>
          <h2>Discover something new today.</h2>
        </div>

        <button type="button" onClick={scrollToProducts}>
          Shop now →
        </button>
      </section>
    </div>
  );
}

export default Home;
