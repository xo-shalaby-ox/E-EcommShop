import axios from "axios";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import { toast } from "sonner";
import { userContext } from "../userContext/UserContext";

export const CartContext = createContext();

const API_BASE = "https://ecommerce.routemisr.com/api/v1";

export default function CartContextProvider({ children }) {
  const [cartId, setCartId] = useState(null);
  const [cartDetails, setCartDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [count, setCount] = useState(0);
  const [localCart, setLocalCart] = useState([]);

  const { userLogin } = useContext(userContext);

  // ✅ Memoize headers to avoid re-creation on each render
  const headers = useMemo(() => ({ token: userLogin }), [userLogin]);

  // ✅ Load local cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("localCart");
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setLocalCart(parsedCart);
        setCount(parsedCart.reduce((total, item) => total + item.count, 0));
      } catch (error) {
        console.error("Error parsing local cart:", error);
        localStorage.removeItem("localCart");
      }
    }
  }, []);

  // ✅ Save local cart to localStorage whenever it changes
  useEffect(() => {
    if (!userLogin && localCart.length >= 0) {
      localStorage.setItem("localCart", JSON.stringify(localCart));
    }
  }, [localCart, userLogin]);

  // ---------- API FUNCTIONS ----------

  const addProductToCart = useCallback(
    async (productId, productData = null) => {
      // If not logged in, add to local cart
      if (!headers.token) {
        setLocalCart((prevCart) => {
          const existingItem = prevCart.find((item) => item.product === productId);
          if (existingItem) {
            return prevCart.map((item) =>
              item.product === productId
                ? { ...item, count: item.count + 1 }
                : item
            );
          }
          return [...prevCart, { product: productId, count: 1, ...productData }];
        });
        return { data: { status: "success", message: "Product added to cart" } };
      }

      // If logged in, use API
      try {
        const response = await axios.post(
          `${API_BASE}/cart`,
          { productId },
          { headers }
        );
        return response;
      } catch (err) {
        console.error("Error adding product to cart:", err);
        toast.error("Error adding product to cart.");
        throw err;
      }
    },
    [headers]
  );

  const getLoggedCart = useCallback(async () => {
    if (!headers.token) return null;

    try {
      const response = await axios.get(`${API_BASE}/cart`, { headers });
      setCartId(response.data?.data?._id || null);
      return response;
    } catch (error) {
      console.error("Error fetching cart:", error);
      toast.error("Error fetching cart. Please login again.");
      return null;
    }
  }, [headers]);

  const updateCartProductQuantity = useCallback(
    async (productId, newCount) => {
      try {
        const res = await axios.put(
          `${API_BASE}/cart/${productId}`,
          { count: newCount },
          { headers }
        );
        return res;
      } catch (err) {
        console.error("Error updating product:", err);
        return null;
      }
    },
    [headers]
  );

  const deleteProductFromCart = useCallback(
    async (productId) => {
      try {
        return await axios.delete(`${API_BASE}/cart/${productId}`, { headers });
      } catch (err) {
        console.error("Error deleting product:", err);
        return null;
      }
    },
    [headers]
  );

  const clearCartProducts = useCallback(async () => {
    try {
      return await axios.delete(`${API_BASE}/cart`, { headers });
    } catch (err) {
      console.error("Error clearing cart:", err);
      return null;
    }
  }, [headers]);

  const checkOut = useCallback(
    async (cartId, url, formData) => {
      try {
        return await axios.post(
          `${API_BASE}/orders/checkout-session/${cartId}?url=${url}`,
          { shippingAddress: formData },
          { headers }
        );
      } catch (err) {
        console.error("Checkout error:", err);
        return null;
      }
    },
    [headers]
  );

  // ---------- STATE UPDATERS ----------

  const updateProductQuantity = useCallback(
    async (id, qty) => {
      if (!id || !qty) return;
      setCurrentId(id);
      setLoading(true);

      const response = await updateCartProductQuantity(id, qty);
      if (response?.data?.status === "success") {
        setCartDetails(response.data.data);
        setCount(response.data.numOfCartItems);
        toast.success("Product updated successfully");
      } else {
        toast.error("Error updating product.");
      }
      setLoading(false);
    },
    [updateCartProductQuantity]
  );

  const addToCart = useCallback(
    async (id, productData = null) => {
      if (!id) return;
      setLoading(true);
      setCurrentId(id);

      try {
        const response = await addProductToCart(id, productData);
        if (response?.data?.status === "success") {
          toast.success(response.data.message || "Product added to cart");

          // Update count based on whether user is logged in or not
          if (userLogin) {
            setCount(response.data.numOfCartItems);
          } else {
            setCount((prevCount) => prevCount + 1);
          }
        } else {
          toast.error(
            response?.data?.message || "Error adding product to cart."
          );
        }
      } catch {
        toast.error("Error adding product to cart.");
      } finally {
        setLoading(false);
      }
    },
    [addProductToCart, userLogin]
  );

  const getCartItem = useCallback(async () => {
    if (!userLogin) {
      // For non-logged users, use local cart
      return;
    }

    const response = await getLoggedCart();
    if (response?.data?.status === "success") {
      setCartDetails(response.data.data);
      setCount(response.data.numOfCartItems);
    } else if (response) {
      toast.error("Error fetching cart items.");
    }
  }, [getLoggedCart, userLogin]);

  // Sync local cart to server when user logs in
  const syncLocalCartToServer = useCallback(async () => {
    if (!userLogin || localCart.length === 0) return;

    try {
      // Add all local cart items to server
      for (const item of localCart) {
        await addProductToCart(item.product);
      }

      // Clear local cart after syncing
      setLocalCart([]);
      localStorage.removeItem("localCart");

      // Refresh cart from server
      await getCartItem();
      toast.success("Cart synced successfully!");
    } catch (error) {
      console.error("Error syncing cart:", error);
      toast.error("Error syncing cart to your account");
    }
  }, [userLogin, localCart, addProductToCart, getCartItem]);

  // Update local cart quantity
  const updateLocalCartQuantity = useCallback((productId, newCount) => {
    setLocalCart((prevCart) => {
      if (newCount <= 0) {
        return prevCart.filter((item) => item.product !== productId);
      }
      return prevCart.map((item) =>
        item.product === productId ? { ...item, count: newCount } : item
      );
    });
    setCount((prevCount) => {
      const currentItem = localCart.find((item) => item.product === productId);
      if (!currentItem) return prevCount;
      return prevCount - currentItem.count + newCount;
    });
  }, [localCart]);

  // Delete from local cart
  const deleteFromLocalCart = useCallback((productId) => {
    setLocalCart((prevCart) => {
      const item = prevCart.find((i) => i.product === productId);
      if (item) {
        setCount((prevCount) => prevCount - item.count);
      }
      return prevCart.filter((i) => i.product !== productId);
    });
  }, []);

  // Clear local cart
  const clearLocalCart = useCallback(() => {
    setLocalCart([]);
    setCount(0);
    localStorage.removeItem("localCart");
  }, []);

  // ---------- EFFECTS ----------
  useEffect(() => {
    if (userLogin) {
      getCartItem();
      // Sync local cart when user logs in
      syncLocalCartToServer();
    }
  }, [userLogin, getCartItem, syncLocalCartToServer]);

  return (
    <CartContext.Provider
      value={{
        addToCart,
        getCartItem,
        updateProductQuantity,
        deleteProductFromCart,
        clearCartProducts,
        checkOut,
        setCartDetails,
        setLoading,
        setCurrentId,
        setCount,
        cartDetails,
        loading,
        currentId,
        count,
        cartId,
        localCart,
        updateLocalCartQuantity,
        deleteFromLocalCart,
        clearLocalCart,
        userLogin,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
