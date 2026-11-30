
import { useEffect, useState } from "react";
import {
  useLocation,
  useNavigate,
  useSearchParams
} from "react-router-dom";

import CategoryFilter from "../components/CategoryFilter";
import ProductGrid from "../components/ProductGrid";

import {
  getProducts,
  searchProducts,
  getCategories,
  getProductsByCategory
} from "../services/productService";

import "./Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get("search") || "";

  // Load categories
  useEffect(() => {
    async function loadCategories() {
      try {
        const categoryData = await getCategories();
        setCategories(categoryData);
      } catch {
        setError("Unable to load categories.");
      }
    }

    loadCategories();
  }, []);

  // Load products and handle global search
  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        setLoading(true);
        setError("");
        setSelectedCategory("all");

        const results = searchQuery.trim()
          ? await searchProducts(searchQuery.trim())
          : await getProducts();

        if (isMounted) {
          setProducts(results);
        }
      } catch {
        if (isMounted) {
          setError("Unable to load products. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, [searchQuery]);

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
  async function handleCategoryChange(category) {
    setSelectedCategory(category);
    setLoading(true);
    setError("");

    try {
      const results =
        category === "all"
          ? searchQuery.trim()
            ? await searchProducts(searchQuery.trim())
            : await getProducts()
          : await getProductsByCategory(category);

      setProducts(results);
    } catch {
      setError("Unable to load this category.");
    } finally {
      setLoading(false);
    }
  }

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

        {/* HERO SECTION */}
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

        {/* PRODUCT COLLECTION */}
        <section className="collection-section" id="products">

          <div className="section-heading">
            <div>
              <span className="section-label">
                EXPLORE THE COLLECTION
              </span>

              <h2>
                {searchQuery
                  ? `Results for "${searchQuery}"`
                  : "Find your next favourite."}
              </h2>
            </div>

            <p>
              Carefully discovered. Beautifully presented.
            </p>
          </div>

          <div id="categories">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
            />
          </div>

          <ProductGrid
            products={products}
            loading={loading}
            error={error}
          />

        </section>

      </main>
    </div>
  );
}

export default Home;
