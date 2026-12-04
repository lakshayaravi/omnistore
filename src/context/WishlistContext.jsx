
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const WishlistContext = createContext(null);
const WISHLIST_STORAGE_KEY = "omnistore_wishlist";

function getSavedWishlist() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(WISHLIST_STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(saved)) return [];

    return saved.filter(
      (item) => item && item.id !== undefined
    );
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(
    getSavedWishlist
  );

  useEffect(() => {
    try {
      localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistItems)
      );
    } catch (error) {
      console.error("Unable to save wishlist:", error);
    }
  }, [wishlistItems]);

  function toggleWishlist(product) {
    if (!product || product.id === undefined) return;

    setWishlistItems((items) => {
      const exists = items.some(
        (item) => String(item.id) === String(product.id)
      );

      return exists
        ? items.filter(
            (item) => String(item.id) !== String(product.id)
          )
        : [...items, product];
    });
  }

  function isInWishlist(id) {
    return wishlistItems.some(
      (item) => String(item.id) === String(id)
    );
  }

  function removeFromWishlist(id) {
    setWishlistItems((items) =>
      items.filter((item) => String(item.id) !== String(id))
    );
  }

  const wishlistCount = wishlistItems.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount,
        toggleWishlist,
        isInWishlist,
        removeFromWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlist must be used inside WishlistProvider"
    );
  }

  return context;
}
