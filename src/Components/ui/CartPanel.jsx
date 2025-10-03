import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Trash2, Plus, Minus, ArrowRight, LogIn } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "@/Context/cartContext/CartContext";
import axios from "axios";

export default function CartPanel({ isOpen, onClose }) {
  const {
    cartDetails,
    count,
    localCart,
    updateProductQuantity,
    deleteProductFromCart,
    updateLocalCartQuantity,
    deleteFromLocalCart,
    userLogin,
    loading,
    currentId,
  } = useContext(CartContext);

  const [productDetails, setProductDetails] = useState({});
  const [deletingId, setDeletingId] = useState(null);

  // Get display cart based on login status
  const displayCart = userLogin ? cartDetails?.products || [] : localCart;

  // Fetch product details for local cart items
  useEffect(() => {
    const fetchProductDetails = async () => {
      if (!userLogin && localCart.length > 0) {
        const details = {};
        for (const item of localCart) {
          if (!productDetails[item.product]) {
            try {
              const response = await axios.get(
                `https://ecommerce.routemisr.com/api/v1/products/${item.product}`
              );
              details[item.product] = response.data.data;
            } catch (error) {
              console.error("Error fetching product details:", error);
            }
          }
        }
        setProductDetails((prev) => ({ ...prev, ...details }));
      }
    };
    fetchProductDetails();
  }, [localCart, userLogin, productDetails]);

  // Calculate total
  const totalPrice = userLogin
    ? cartDetails?.totalCartPrice || 0
    : localCart.reduce((total, item) => {
        const product = productDetails[item.product];
        return total + (product?.price || 0) * item.count;
      }, 0);

  // Handle quantity change
  const handleQuantityChange = async (productId, newCount) => {
    if (userLogin) {
      await updateProductQuantity(productId, newCount);
    } else {
      updateLocalCartQuantity(productId, newCount);
    }
  };

  // Handle delete
  const handleDelete = async (productId) => {
    setDeletingId(productId);
    if (userLogin) {
      await deleteProductFromCart(productId);
    } else {
      deleteFromLocalCart(productId);
    }
    setDeletingId(null);
  };

  // Handle checkout
  const handleCheckout = () => {
    onClose();
    if (!userLogin) {
      window.location.href = "/login";
    } else {
      window.location.href = "/cart";
    }
  };

  const handleViewCart = () => {
    onClose();
    window.location.href = "/cart";
  };

  const handleStartShopping = () => {
    onClose();
    window.location.href = "/products";
  };

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Cart Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-screen w-full sm:w-96 bg-background border-l border-border shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <ShoppingCart className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-foreground">Shopping Cart</h2>
                  <p className="text-xs text-muted-foreground">
                    {count} {count === 1 ? "item" : "items"}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items - Scrollable area that takes remaining space */}
            <div className="flex-1 overflow-y-auto p-4">
              {count === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="p-4 bg-muted/50 rounded-full mb-4">
                    <ShoppingCart className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Add items to get started
                  </p>
                  <button
                    onClick={handleStartShopping}
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {displayCart.map((item) => {
                    const product = userLogin ? item.product : productDetails[item.product];
                    const quantity = item.count;
                    const productId = userLogin ? item.product._id : item.product;

                    if (!product) {
                      return (
                        <div
                          key={productId}
                          className="bg-card border border-border rounded-xl p-3 animate-pulse"
                        >
                          <div className="flex gap-3">
                            <div className="w-16 h-16 bg-muted rounded-lg" />
                            <div className="flex-1 space-y-2">
                              <div className="h-4 bg-muted rounded w-3/4" />
                              <div className="h-3 bg-muted rounded w-1/2" />
                            </div>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <motion.div
                        key={productId}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        className="bg-card border border-border rounded-xl p-3 hover:shadow-md transition-shadow"
                      >
                        <div className="flex gap-3">
                          <img
                            src={product.imageCover}
                            alt={product.title}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-semibold text-foreground line-clamp-1">
                              {product.title}
                            </h3>
                            <p className="text-sm font-bold text-primary mt-1">
                              ${product.price}
                            </p>
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center space-x-1">
                                <button
                                  onClick={() => handleQuantityChange(productId, quantity - 1)}
                                  disabled={loading && currentId === productId}
                                  className="p-1 rounded border border-border hover:bg-accent disabled:opacity-50 transition-colors"
                                >
                                  <Minus size={12} />
                                </button>
                                <span className="px-2 py-1 text-xs font-medium min-w-[30px] text-center">
                                  {quantity}
                                </span>
                                <button
                                  onClick={() => handleQuantityChange(productId, quantity + 1)}
                                  disabled={loading && currentId === productId}
                                  className="p-1 rounded border border-border hover:bg-accent disabled:opacity-50 transition-colors"
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                              <button
                                onClick={() => handleDelete(productId)}
                                disabled={deletingId === productId}
                                className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 transition-colors disabled:opacity-50"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer - Fixed at bottom */}
            {count > 0 && (
              <div className="flex-shrink-0 border-t border-border p-4 space-y-3 bg-background">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">
                    Subtotal
                  </span>
                  <span className="text-lg font-bold text-foreground">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>

                {!userLogin && (
                  <div className="p-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                    <p className="text-xs text-yellow-800 dark:text-yellow-300 flex items-center gap-2">
                      <LogIn className="w-3 h-3" />
                      Login required for checkout
                    </p>
                  </div>
                )}

                <button
                  onClick={handleCheckout}
                  className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2"
                >
                  <span>{userLogin ? "Checkout" : "Login to Checkout"}</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={handleViewCart}
                  className="w-full border border-border text-foreground py-2 rounded-xl font-medium hover:bg-accent transition-colors text-sm"
                >
                  View Full Cart
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
