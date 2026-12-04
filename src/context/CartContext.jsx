
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

const CartContext = createContext(null);
const CART_STORAGE_KEY = "omnistore_cart";

function getSavedCart() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(CART_STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(saved)) return [];

    return saved
      .filter(
        (item) =>
          item &&
          item.id !== undefined &&
          Number.isFinite(Number(item.price)) &&
          Number(item.price) >= 0
      )
      .map((item) => ({
        ...item,
        quantity: Math.max(
          1,
          Math.floor(Number(item.quantity) || 1)
        )
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(getSavedCart);

  useEffect(() => {
    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cartItems)
      );
    } catch (error) {
      console.error("Unable to save cart:", error);
    }
  }, [cartItems]);

  function addToCart(product, quantity = 1) {
    if (
      !product ||
      product.id === undefined ||
      !Number.isFinite(Number(product.price)) ||
      Number(product.price) < 0
    ) return;

    const amount = Math.max(
      1,
      Math.floor(Number(quantity) || 1)
    );

    setCartItems((items) => {
      const existing = items.find(
        (item) => String(item.id) === String(product.id)
      );

      if (existing) {
        return items.map((item) =>
          String(item.id) === String(product.id)
            ? { ...item, quantity: item.quantity + amount }
            : item
        );
      }

      return [...items, { ...product, quantity: amount }];
    });
  }

  function increaseQuantity(id) {
    setCartItems((items) =>
      items.map((item) =>
        String(item.id) === String(id)
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function decreaseQuantity(id) {
    setCartItems((items) =>
      items
        .map((item) =>
          String(item.id) === String(id)
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCartItems((items) =>
      items.filter((item) => String(item.id) !== String(id))
    );
  }

  function clearCart() {
    setCartItems([]);
  }

  const { cartCount, subtotal } = useMemo(
    () =>
      cartItems.reduce(
        (totals, item) => {
          const quantity = Math.max(0, Number(item.quantity) || 0);
          const price = Math.max(0, Number(item.price) || 0);

          totals.cartCount += quantity;
          totals.subtotal += price * quantity;

          return totals;
        },
        { cartCount: 0, subtotal: 0 }
      ),
    [cartItems]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        cartCount,
        subtotal,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
