
import localProducts from "../data/products";

const API_URL = "https://dummyjson.com/products";

export async function getProducts() {
  try {
    const response = await fetch(`${API_URL}?limit=20`);

    if (!response.ok) {
      throw new Error("Unable to load products");
    }

    const data = await response.json();

    return data.products;
  } catch (error) {
    console.error("Product loading error:", error);
    return localProducts;
  }
}

export async function searchProducts(query) {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return getProducts();
  }

  try {
    const response = await fetch(
      `${API_URL}/search?q=${encodeURIComponent(trimmedQuery)}`
    );

    if (!response.ok) {
      throw new Error("Product search failed");
    }

    const data = await response.json();

    return data.products;
  } catch (error) {
    console.error("Search error:", error);

    return localProducts.filter((product) =>
      `${product.title} ${product.category} ${product.brand}`
        .toLowerCase()
        .includes(trimmedQuery.toLowerCase())
    );
  }
}

export async function getCategories() {
  try {
    const response = await fetch(`${API_URL}/category-list`);

    if (!response.ok) {
      throw new Error("Unable to load categories");
    }

    return await response.json();
  } catch (error) {
    console.error("Category loading error:", error);

    return [
      "beauty",
      "electronics",
      "fashion",
      "lifestyle"
    ];
  }
}

export async function getProductsByCategory(category) {
  try {
    const response = await fetch(
      `${API_URL}/category/${encodeURIComponent(category)}`
    );

    if (!response.ok) {
      throw new Error("Unable to load category products");
    }

    const data = await response.json();

    return data.products;
  } catch (error) {
    console.error("Category search error:", error);

    return [];
  }
}

export async function getProductById(id) {
  if (String(id).startsWith("local-")) {
    return localProducts.find(
      (product) => product.id === id
    ) || null;
  }

  try {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
      throw new Error("Product not found");
    }

    return await response.json();
  } catch (error) {
    console.error("Product details error:", error);

    return null;
  }
}
