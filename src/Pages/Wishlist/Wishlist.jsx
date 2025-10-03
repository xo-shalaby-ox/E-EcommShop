import { motion, AnimatePresence } from "framer-motion";
import { Heart, ArrowRight, ShoppingCart, Trash2, Loader2, Star } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { wishlistContext } from "@/Context/wishlistContext/WishlistContext";
import { CartContext } from "@/Context/cartContext/CartContext";
import { userContext } from "@/Context/userContext/UserContext";
import { toast } from "sonner";

export default function Wishlist() {
  const { wishCount, wishlistData, removeFromWishlist, wishLoading } = useContext(wishlistContext);
  const { addToCart } = useContext(CartContext);
  const { userLogin } = useContext(userContext);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  // Handle initial loading - set timeout to prevent infinite loading
  useEffect(() => {
    // If not logged in, immediately stop loading
    if (!userLogin) {
      setIsInitialLoading(false);
      return;
    }

    // Set timeout fallback to prevent infinite loading
    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 2000);

    // If wishLoading is false, data has been fetched
    if (!wishLoading) {
      setIsInitialLoading(false);
      clearTimeout(timer);
    }

    return () => clearTimeout(timer);
  }, [wishLoading, userLogin, wishlistData]);

  const handleAddToCart = async (productId) => {
    try {
      await addToCart(productId);
      toast.success("Added to cart!");
    } catch (error) {
      toast.error("Failed to add to cart");
    }
  };

  const handleRemoveFromWishlist = async (productId) => {
    try {
      await removeFromWishlist(productId);
      toast.success("Removed from wishlist");
    } catch (error) {
      toast.error("Failed to remove from wishlist");
    }
  };

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-full">
              <Heart className="w-8 h-8 text-red-500 fill-red-500" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4 text-foreground">My Wishlist</h1>
          <p className="text-muted-foreground">
            {wishCount > 0 ? `You have ${wishCount} item${wishCount > 1 ? 's' : ''} in your wishlist` : 'Your wishlist is empty'}
          </p>
        </motion.div>

        {isInitialLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="bg-card border border-border rounded-xl shadow-lg overflow-hidden animate-pulse">
                <div className="aspect-square bg-muted" />
                <div className="p-4">
                  <div className="h-5 bg-muted rounded w-3/4 mb-2" />
                  <div className="h-4 bg-muted rounded w-1/2 mb-4" />
                  <div className="flex gap-2">
                    <div className="flex-1 h-10 bg-muted rounded" />
                    <div className="w-10 h-10 bg-muted rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : wishCount === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border rounded-2xl shadow-xl p-12 text-center"
          >
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-12 h-12 text-red-500" />
              </div>
              <h2 className="text-2xl font-bold mb-3 text-foreground">Your Wishlist is Empty</h2>
              <p className="text-muted-foreground mb-8">
                Save your favorite items to your wishlist and never lose track of what you love.
              </p>
              <a
                href="/products"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-all transform hover:scale-105"
              >
                <span>Start Browsing</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {wishlistData?.map((product, index) => (
                <motion.div
                  key={product._id || product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-card border border-border rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
                >
                  <a href={`/products/${product._id || product.id}`} className="relative block aspect-square overflow-hidden bg-secondary">
                    <img
                      src={product.imageCover}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    {product.priceAfterDiscount && product.priceAfterDiscount < product.price && (
                      <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                        -{Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)}% OFF
                      </div>
                    )}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleRemoveFromWishlist(product._id || product.id);
                      }}
                      className="absolute top-3 right-3 p-2 bg-card rounded-full shadow-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                    </button>
                  </a>

                  <div className="p-4">
                    <a href={`/products/${product._id || product.id}`}>
                      <h3 className="font-semibold text-foreground mb-2 line-clamp-2 hover:text-primary transition-colors">
                        {product.title}
                      </h3>
                    </a>

                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={`${
                              i < Math.floor(product.ratingsAverage || 0)
                                ? "text-primary fill-primary"
                                : "text-muted-foreground/30"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        ({product.ratingsQuantity || 0})
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xl font-bold text-foreground">
                        {product.priceAfterDiscount || product.price} EGP
                      </span>
                      {product.priceAfterDiscount && product.priceAfterDiscount < product.price && (
                        <span className="text-sm text-muted-foreground line-through">
                          {product.price} EGP
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => handleAddToCart(product._id || product.id)}
                      className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:bg-primary/90 transition-all flex items-center justify-center gap-2 transform hover:scale-105"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}