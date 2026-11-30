
import { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("omnistore_wishlist")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "omnistore_wishlist",
      JSON.stringify(wishlistItems)
    );
  }, [wishlistItems]);

  function toggleWishlist(product) {
    setWishlistItems((currentItems) => {
      const alreadySaved = currentItems.some(
        (item) => String(item.id) === String(product.id)
      );

      if (alreadySaved) {
        return currentItems.filter(
          (item) => String(item.id) !== String(product.id)
        );
      }

      return [...currentItems, product];
    });
  }

  function isInWishlist(id) {
    return wishlistItems.some(
      (item) => String(item.id) === String(id)
    );
  }

  function removeFromWishlist(id) {
    setWishlistItems((currentItems) =>
      currentItems.filter(
        (item) => String(item.id) !== String(id)
      )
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
    throw new Error("useWishlist must be used inside WishlistProvider");
  }

  return context;
}
