
const API_URL = "https://dummyjson.com/products";

// Fetch 30 real products
export async function getProducts() {
  const response = await fetch(`${API_URL}?limit=30`);

  if (!response.ok) {
    throw new Error("Unable to load products.");
  }

  const data = await response.json();
  return data.products;
}

// Search real API products
export async function searchProducts(query) {
  const response = await fetch(
    `${API_URL}/search?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error("Product search failed.");
  }

  const data = await response.json();
  return data.products;
}

// Fetch categories
export async function getCategories() {
  const response = await fetch(`${API_URL}/category-list`);

  if (!response.ok) {
    throw new Error("Unable to load categories.");
  }

  return await response.json();
}

// Fetch products by category
export async function getProductsByCategory(category) {
  const response = await fetch(
    `${API_URL}/category/${encodeURIComponent(category)}?limit=30`
  );

  if (!response.ok) {
    throw new Error("Unable to load category products.");
  }

  const data = await response.json();
  return data.products;
}

// Fetch one product by ID
export async function getProductById(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Product not found.");
  }

  return await response.json();
}
