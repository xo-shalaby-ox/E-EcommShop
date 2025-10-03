import { userContext } from "@/Context/userContext/UserContext";
import { CartContext } from "@/Context/cartContext/CartContext";
import { wishlistContext } from "@/Context/wishlistContext/WishlistContext";
import { ThemeToggle } from "@/Components/ui/theme-toggle";
import CartPanel from "@/Components/ui/CartPanel";
import {
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  LogOut,
  LogIn,
  UserPlus,
  Package,
  Grid3X3,
  Star,
} from "lucide-react";
import { useContext, useState } from "react";
import { useLocation } from "react-router-dom";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isCartPanelOpen, setIsCartPanelOpen] = useState(false);

  const { userLogin, userName, setUserLogin, setUserName } =
    useContext(userContext);
  const { count: cartCount } = useContext(CartContext);
  const { wishCount } = useContext(wishlistContext);

  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userName");
    setUserLogin(null);
    setUserName(null);
    setIsUserMenuOpen(false);
    toast.success("Logged out successfully");
    window.location.href = "/";
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };


  const isActiveRoute = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navLinkClass = (path) =>
    `relative flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
      isActiveRoute(path)
        ? "text-primary bg-primary/10 shadow-sm"
        : "text-muted-foreground hover:text-primary hover:bg-accent"
    }`;

  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-background/80 border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-sm">
                <span className="text-primary-foreground font-bold text-xl">E</span>
              </div>
              <span className="text-xl font-bold text-foreground">EcommShop</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2">
            {userLogin && (
              <>
                <a href="/products" className={navLinkClass("/products")}>
                  <Package size={18} />
                  <span>Products</span>
                </a>

                <a href="/categories" className={navLinkClass("/categories")}>
                  <Grid3X3 size={18} />
                  <span>Categories</span>
                </a>

                <a href="/brands" className={navLinkClass("/brands")}>
                  <Star size={18} />
                  <span>Brands</span>
                </a>
              </>
            )}
          </nav>

          {/* Desktop Right Side */}
          <div className="hidden lg:flex items-center space-x-3">
            <ThemeToggle />

            {/* Cart - Always visible */}
            <button
              onClick={() => setIsCartPanelOpen(true)}
              className="relative p-2.5 rounded-xl text-muted-foreground hover:text-primary hover:bg-accent transition-all duration-300"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
            </button>

            {userLogin ? (
              <>

                {/* Wishlist */}
                <a
                  href="/wishlist"
                  className="relative p-2.5 rounded-xl text-muted-foreground hover:text-red-500 hover:bg-accent transition-all duration-300"
                >
                  <Heart size={20} />
                  {wishCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                      {wishCount}
                    </span>
                  )}
                </a>

                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={toggleUserMenu}
                    className="flex items-center space-x-2 px-3 py-2.5 rounded-xl text-muted-foreground hover:text-primary hover:bg-accent transition-all duration-300"
                  >
                    <User size={18} />
                    <span className="text-sm font-medium max-w-24 truncate">
                      {userName || "User"}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-48 bg-card rounded-xl shadow-lg border border-border py-2 z-50"
                      >
                        <a
                          href="/profile"
                          className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-accent transition-colors block"
                        >
                          Profile
                        </a>
                        <a
                          href="/orders"
                          className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-accent transition-colors block"
                        >
                          My Orders
                        </a>
                        <hr className="my-2 border-border" />
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center space-x-2"
                        >
                          <LogOut size={16} />
                          <span>Sign Out</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <a
                  href="/login"
                  className="flex items-center space-x-2 px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-primary rounded-xl hover:bg-accent transition-all duration-300"
                >
                  <LogIn size={18} />
                  <span>Sign In</span>
                </a>
                <a
                  href="/signup"
                  className="flex items-center space-x-2 px-4 py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-xl hover:bg-primary/90 transition-all duration-300 shadow-sm"
                >
                  <UserPlus size={18} />
                  <span>Sign Up</span>
                </a>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={toggleMobileMenu}
              className="p-2.5 rounded-xl text-muted-foreground hover:text-primary hover:bg-accent transition-all duration-300"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t border-border bg-background/95 backdrop-blur-sm"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                {userLogin ? (
                  <>
                    <a
                      href="/products"
                      className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                        isActiveRoute("/products")
                          ? "text-primary bg-primary/10"
                          : "text-muted-foreground hover:text-primary hover:bg-accent"
                      }`}
                    >
                      <Package size={20} />
                      <span>Products</span>
                    </a>

                    <a
                      href="/categories"
                      className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                        isActiveRoute("/categories")
                          ? "text-primary bg-primary/10"
                          : "text-muted-foreground hover:text-primary hover:bg-accent"
                      }`}
                    >
                      <Grid3X3 size={20} />
                      <span>Categories</span>
                    </a>

                    <a
                      href="/brands"
                      className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                        isActiveRoute("/brands")
                          ? "text-primary bg-primary/10"
                          : "text-muted-foreground hover:text-primary hover:bg-accent"
                      }`}
                    >
                      <Star size={20} />
                      <span>Brands</span>
                    </a>

                    <div className="border-t border-border pt-4 pb-3">
                      <div className="flex items-center px-3 mb-3">
                        <User size={20} className="text-muted-foreground mr-3" />
                        <span className="text-base font-medium text-foreground">
                          {userName || "User"}
                        </span>
                      </div>

                      <div className="flex space-x-4 px-3 mb-3">
                        <button
                          onClick={() => {
                            setIsCartPanelOpen(true);
                            setIsMobileMenuOpen(false);
                          }}
                          className="flex items-center space-x-2 px-3 py-2 rounded-xl text-muted-foreground hover:text-primary hover:bg-accent transition-all duration-300"
                        >
                          <div className="relative">
                            <ShoppingCart size={20} />
                            {cartCount > 0 && (
                              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-4 w-4 flex items-center justify-center">
                                {cartCount}
                              </span>
                            )}
                          </div>
                          <span>Cart</span>
                        </button>

                        <a
                          href="/wishlist"
                          className="flex items-center space-x-2 px-3 py-2 rounded-xl text-muted-foreground hover:text-red-500 hover:bg-accent transition-all duration-300"
                        >
                          <div className="relative">
                            <Heart size={20} />
                            {wishCount > 0 && (
                              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                                {wishCount}
                              </span>
                            )}
                          </div>
                          <span>Wishlist</span>
                        </a>
                      </div>

                      <a
                        href="/profile"
                        className="w-full text-left px-3 py-2 text-base font-medium text-foreground hover:bg-accent rounded-xl transition-all duration-300 block"
                      >
                        Profile
                      </a>

                      <a
                        href="/orders"
                        className="w-full text-left px-3 py-2 text-base font-medium text-foreground hover:bg-accent rounded-xl transition-all duration-300 block"
                      >
                        My Orders
                      </a>

                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-3 py-2 text-base font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all duration-300 flex items-center space-x-2"
                      >
                        <LogOut size={20} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="border-t border-border pt-4 pb-3 space-y-1">
                    <a
                      href="/login"
                      className="w-full flex items-center space-x-3 px-3 py-3 text-base font-medium text-foreground hover:bg-accent rounded-xl transition-all duration-300"
                    >
                      <LogIn size={20} />
                      <span>Sign In</span>
                    </a>
                    <div className="px-3">
                      <a
                        href="/signup"
                        className="w-full flex items-center justify-center space-x-3 px-3 py-3 text-base font-medium bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all duration-300 shadow-lg"
                      >
                        <UserPlus size={20} />
                        <span>Sign Up</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Overlay for user menu */}
      {isUserMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsUserMenuOpen(false)}
        />
      )}

      {/* Cart Panel */}
      <CartPanel isOpen={isCartPanelOpen} onClose={() => setIsCartPanelOpen(false)} />
    </header>
  );
}