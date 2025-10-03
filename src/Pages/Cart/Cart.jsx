import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, ArrowRight, Minus, Plus, Trash2, LogIn, Package, Percent, Truck, Tag, ChevronRight, X } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "@/Context/cartContext/CartContext";
import axios from "axios";
import { toast } from "sonner";

export default function Cart() {
  const {
    cartDetails,
    count,
    localCart,
    updateProductQuantity,
    deleteProductFromCart,
    clearCartProducts,
    updateLocalCartQuantity,
    deleteFromLocalCart,
    clearLocalCart,
    userLogin,
    loading,
    currentId,
  } = useContext(CartContext);

  const [loadingProducts, setLoadingProducts] = useState({});
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isProductDetailsFetched, setIsProductDetailsFetched] = useState(false);

  // Get display cart based on login status
  const displayCart = userLogin ? cartDetails?.products || [] : localCart;
  const [productDetails, setProductDetails] = useState({});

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
        setIsProductDetailsFetched(true);
      } else if (!userLogin && localCart.length === 0) {
        setIsProductDetailsFetched(true);
      }
    };
    fetchProductDetails();
  }, [localCart, userLogin]);

  // Handle initial loading state
  useEffect(() => {
    if (userLogin) {
      // For logged-in users, wait for cartDetails to be fetched
      if (cartDetails !== null) {
        setIsInitialLoading(false);
      }
    } else {
      // For non-logged users, wait for product details or immediate if no cart
      if (isProductDetailsFetched || localCart.length === 0) {
        setIsInitialLoading(false);
      }
    }
  }, [userLogin, cartDetails, isProductDetailsFetched, localCart]);

  // Calculate subtotal and savings
  const subtotal = userLogin
    ? cartDetails?.totalCartPrice || 0
    : localCart.reduce((total, item) => {
        const product = productDetails[item.product];
        return total + (product?.price || 0) * item.count;
      }, 0);

  const savings = displayCart.reduce((total, item) => {
    const product = userLogin ? item.product : productDetails[item.product];
    if (!product) return total;

    const originalPrice = product.price || 0;
    const discountPrice = product.priceAfterDiscount || originalPrice;
    const quantity = item.count;

    return total + (originalPrice - discountPrice) * quantity;
  }, 0);

  const shipping = subtotal >= 500 ? 0 : 50;
  const totalPrice = subtotal + shipping;

  // Handle quantity change
  const handleQuantityChange = async (productId, newCount, currentCount) => {
    if (newCount < 1) {
      handleDelete(productId);
      return;
    }

    if (userLogin) {
      await updateProductQuantity(productId, newCount);
    } else {
      updateLocalCartQuantity(productId, newCount);
    }
  };

  // Handle delete
  const handleDelete = async (productId) => {
    if (userLogin) {
      setLoadingProducts((prev) => ({ ...prev, [productId]: true }));
      await deleteProductFromCart(productId);
      setLoadingProducts((prev) => ({ ...prev, [productId]: false }));
      toast.success("Item removed from cart");
    } else {
      deleteFromLocalCart(productId);
      toast.success("Item removed from cart");
    }
  };

  // Handle clear cart
  const handleClearCart = async () => {
    if (userLogin) {
      await clearCartProducts();
    } else {
      clearLocalCart();
    }
    setShowClearConfirm(false);
    toast.success("Cart cleared");
  };

  // Handle checkout
  const handleCheckout = () => {
    if (!userLogin) {
      window.location.href = "/login";
    } else {
      window.location.href = "/checkout";
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 sm:py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Shopping Cart</h1>
              <p className="text-muted-foreground">
                {count > 0 ? `${count} item${count > 1 ? 's' : ''} in your cart` : 'Your cart is empty'}
              </p>
            </div>
            {count > 0 && (
              <button
                onClick={() => setShowClearConfirm(true)}
                className="hidden sm:flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span className="font-medium">Clear Cart</span>
              </button>
            )}
          </div>
        </motion.div>

        {isInitialLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="bg-card border border-border rounded-xl shadow-lg p-4 sm:p-6 animate-pulse">
                  <div className="flex gap-4">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 bg-muted rounded-lg flex-shrink-0" />
                    <div className="flex-1">
                      <div className="h-5 bg-muted rounded w-3/4 mb-2" />
                      <div className="h-4 bg-muted rounded w-1/2 mb-4" />
                      <div className="flex items-end justify-between mt-4">
                        <div className="h-6 bg-muted rounded w-24" />
                        <div className="h-10 bg-muted rounded w-32" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-xl shadow-xl p-6 animate-pulse">
                <div className="h-6 bg-muted rounded w-1/2 mb-6" />
                <div className="space-y-4">
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-4 bg-muted rounded w-3/4" />
                  <div className="h-12 bg-muted rounded w-full mt-6" />
                </div>
              </div>
            </div>
          </div>
        ) : count === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border rounded-2xl shadow-xl p-12 text-center"
          >
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingCart className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-3 text-foreground">Your Cart is Empty</h2>
              <p className="text-muted-foreground mb-8">
                Looks like you haven't added anything to your cart yet. Start shopping to find amazing products!
              </p>
              <a
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-all transform hover:scale-105"
              >
                <span>Start Shopping</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence mode="popLayout">
                {displayCart.map((item, index) => {
                  const product = userLogin ? item.product : productDetails[item.product];
                  const quantity = item.count;
                  const productId = userLogin ? item.product._id : item.product;

                  if (!product) return null;

                  const price = product.priceAfterDiscount || product.price;
                  const originalPrice = product.price;
                  const hasDiscount = product.priceAfterDiscount && product.priceAfterDiscount < product.price;

                  return (
                    <motion.div
                      key={productId}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-card border border-border rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
                    >
                      <div className="p-4 sm:p-6">
                        <div className="flex gap-4">
                          {/* Product Image */}
                          <a
                            href={`/products/${productId}`}
                            className="relative flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32 rounded-lg overflow-hidden bg-secondary"
                          >
                            <img
                              src={product.imageCover}
                              alt={product.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            {hasDiscount && (
                              <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                                -{Math.round(((originalPrice - price) / originalPrice) * 100)}%
                              </div>
                            )}
                          </a>

                          {/* Product Details */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1">
                                <a
                                  href={`/products/${productId}`}
                                  className="font-semibold text-foreground hover:text-primary line-clamp-2 transition-colors"
                                >
                                  {product.title}
                                </a>
                                <div className="flex items-center gap-2 mt-1">
                                  {product.category?.name && (
                                    <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
                                      {product.category.name}
                                    </span>
                                  )}
                                  {product.brand?.name && (
                                    <span className="text-xs text-muted-foreground">
                                      • {product.brand.name}
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Delete Button - Desktop */}
                              <button
                                onClick={() => handleDelete(productId)}
                                disabled={loadingProducts[productId]}
                                className="hidden sm:flex p-2 text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all disabled:opacity-50"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>

                            {/* Price and Quantity */}
                            <div className="flex items-end justify-between mt-4 gap-4">
                              {/* Price */}
                              <div className="flex flex-col">
                                <div className="flex items-center gap-2">
                                  <span className="text-xl font-bold text-foreground">
                                    {price} EGP
                                  </span>
                                  {hasDiscount && (
                                    <span className="text-sm text-muted-foreground line-through">
                                      {originalPrice} EGP
                                    </span>
                                  )}
                                </div>
                                <span className="text-sm text-muted-foreground">
                                  {(price * quantity).toFixed(0)} EGP total
                                </span>
                              </div>

                              {/* Quantity Controls */}
                              <div className="flex items-center gap-2 bg-secondary rounded-lg p-1">
                                <button
                                  onClick={() => handleQuantityChange(productId, quantity - 1, quantity)}
                                  disabled={loading && currentId === productId}
                                  className="p-2 hover:bg-muted rounded-lg transition-colors disabled:opacity-50"
                                >
                                  <Minus className="w-4 h-4 text-foreground" />
                                </button>
                                <span className="px-3 py-1 min-w-[40px] text-center font-semibold text-foreground">
                                  {quantity}
                                </span>
                                <button
                                  onClick={() => handleQuantityChange(productId, quantity + 1, quantity)}
                                  disabled={loading && currentId === productId}
                                  className="p-2 hover:bg-muted rounded-lg transition-colors disabled:opacity-50"
                                >
                                  <Plus className="w-4 h-4 text-foreground" />
                                </button>
                              </div>
                            </div>

                            {/* Delete Button - Mobile */}
                            <button
                              onClick={() => handleDelete(productId)}
                              disabled={loadingProducts[productId]}
                              className="sm:hidden flex items-center gap-2 mt-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 px-3 py-2 rounded-lg transition-all w-full justify-center"
                            >
                              <Trash2 className="w-4 h-4" />
                              <span className="text-sm font-medium">Remove</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Order Summary - Sticky Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card border border-border rounded-xl shadow-xl p-6 sticky top-20"
              >
                <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>

                {/* Price Breakdown */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>Subtotal ({count} items)</span>
                    <span className="font-medium text-foreground">{subtotal.toFixed(0)} EGP</span>
                  </div>

                  {savings > 0 && (
                    <div className="flex items-center justify-between text-green-600 dark:text-green-400">
                      <span className="flex items-center gap-1">
                        <Percent className="w-4 h-4" />
                        Savings
                      </span>
                      <span className="font-medium">-{savings.toFixed(0)} EGP</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Truck className="w-4 h-4" />
                      Shipping
                    </span>
                    <span className="font-medium text-foreground">
                      {shipping === 0 ? 'FREE' : `${shipping} EGP`}
                    </span>
                  </div>

                  {subtotal < 500 && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                      <p className="text-xs text-blue-700 dark:text-blue-300">
                        Add {(500 - subtotal).toFixed(0)} EGP more for free shipping!
                      </p>
                    </div>
                  )}

                  <div className="border-t border-border pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-foreground">Total</span>
                      <span className="text-2xl font-bold text-foreground">
                        {totalPrice.toFixed(0)} EGP
                      </span>
                    </div>
                  </div>
                </div>

                {/* Login Notice */}
                {!userLogin && (
                  <div className="mb-4 p-4 bg-primary/10 border border-primary/20 rounded-lg">
                    <div className="flex items-start gap-3">
                      <LogIn className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-card-foreground mb-1">
                          Login Required
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Please log in to proceed with checkout
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Checkout Button */}
                <button
                  onClick={handleCheckout}
                  className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-semibold hover:bg-primary/90 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 mb-3"
                >
                  <span>{userLogin ? "Proceed to Checkout" : "Login to Checkout"}</span>
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Continue Shopping */}
                <a
                  href="/products"
                  className="w-full border-2 border-border text-foreground py-3 rounded-xl font-medium hover:bg-secondary transition-colors flex items-center justify-center gap-2"
                >
                  <span>Continue Shopping</span>
                </a>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="grid grid-cols-2 gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                        <Truck className="w-4 h-4 text-green-600 dark:text-green-400" />
                      </div>
                      <span>Free Shipping</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                        <Package className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <span>Easy Returns</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Clear Cart - Mobile */}
              {count > 0 && (
                <button
                  onClick={() => setShowClearConfirm(true)}
                  className="sm:hidden w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 text-red-600 bg-card border-2 border-red-500 rounded-xl font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                  <span>Clear Cart</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Clear Cart Confirmation Modal */}
      <AnimatePresence>
        {showClearConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowClearConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-border rounded-2xl shadow-2xl p-6 max-w-md w-full"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-full">
                  <Trash2 className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Clear Cart?</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Are you sure you want to remove all items from your cart? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="flex-1 px-4 py-3 border-2 border-border text-foreground rounded-xl font-medium hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleClearCart}
                  className="flex-1 px-4 py-3 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
