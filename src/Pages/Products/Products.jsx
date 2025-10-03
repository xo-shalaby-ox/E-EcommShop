import {
  Search,
  Filter,
  Grid,
  List,
  ShoppingCart,
  Heart,
  X,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState, useMemo, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CartContext } from "../../Context/cartContext/CartContext";
import { wishlistContext } from "../../Context/wishlistContext/WishlistContext";
import axios from "axios";

// Loading skeleton component
const ProductSkeleton = () => (
  <div className="bg-card rounded-xl shadow-lg overflow-hidden animate-pulse border border-border">
    <div className="w-full h-48 bg-muted"></div>
    <div className="p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="h-4 bg-muted rounded w-20"></div>
        <div className="h-4 bg-muted rounded w-16"></div>
      </div>
      <div className="h-5 bg-muted rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-muted rounded w-1/2 mb-4"></div>
      <div className="flex items-center justify-between">
        <div className="h-6 bg-muted rounded w-16"></div>
        <div className="h-8 bg-muted rounded w-20"></div>
      </div>
    </div>
  </div>
);

// Image component with fallback
const ProductImage = ({ src, alt, className, onError }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
    if (onError) onError();
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  if (imageError) {
    return (
      <div className={`${className} bg-muted flex items-center justify-center`}>
        <div className="text-center text-muted-foreground">
          <div className="w-16 h-16 mx-auto mb-2 bg-muted/50 rounded-lg flex items-center justify-center">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
          </div>
          <p className="text-xs">Image not available</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {imageLoading && (
        <div className="absolute inset-0 bg-muted animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin"></div>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`${className} ${imageLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        onError={handleImageError}
        onLoad={handleImageLoad}
      />
    </div>
  );
};

export default function Products() {
  const { addToCart, loading: cartLoading, currentId: cartCurrentId } = useContext(CartContext);
  const { handleWishlistToggle, wishlistDetails, wishLoading, wishCurrentID } = useContext(wishlistContext);
  const [viewMode, setViewMode] = useState("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [minRating, setMinRating] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const productsPerPage = 12;

  // Get URL parameters for category/brand filtering
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    const brandParam = urlParams.get('brand');

    if (categoryParam) {
      setSelectedCategories([categoryParam]);
    }
    if (brandParam) {
      setSelectedBrands([brandParam]);
    }
  }, []);

  // Price ranges for filtering
  const priceRanges = [
    { id: "under-500", name: "Under $500", min: 0, max: 500 },
    { id: "500-1000", name: "$500 - $1000", min: 500, max: 1000 },
    { id: "1000-2000", name: "$1000 - $2000", min: 1000, max: 2000 },
    { id: "2000-3000", name: "$2000 - $3000", min: 2000, max: 3000 },
    { id: "over-3000", name: "Over $3000", min: 3000, max: Infinity },
  ];

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(
          "https://ecommerce.routemisr.com/api/v1/products"
        );
        const apiProducts = response.data.data;

        // Transform API data to match component structure
        const transformedProducts = apiProducts.map((product) => ({
          id: product.id,
          name: product.title,
          description: product.description,
          price: product.priceAfterDiscount || product.price,
          originalPrice: product.priceAfterDiscount ? product.price : null,
          image: product.imageCover,
          category: product.category.name,
          brand: product.brand.name,
          rating: product.ratingsAverage || 0,
          inStock: product.quantity > 0,
        }));

        setProducts(transformedProducts);

        // Extract unique categories
        const uniqueCategories = [...new Set(apiProducts.map(p => p.category.name))];
        const categoryList = uniqueCategories.map((cat) => ({
          id: cat.toLowerCase(),
          name: cat,
          count: apiProducts.filter(p => p.category.name === cat).length
        }));
        setCategories(categoryList);

        // Extract unique brands
        const uniqueBrands = [...new Set(apiProducts.map(p => p.brand.name))];
        const brandList = uniqueBrands.map((brand) => ({
          id: brand.toLowerCase(),
          name: brand,
          count: apiProducts.filter(p => p.brand.name === brand).length
        }));
        setBrands(brandList);

      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Check if product is in wishlist
  const isProductInWishlist = (productId) => {
    return wishlistDetails.some(item => item.id === productId);
  };

  // Handle add to cart
  const handleAddToCart = async (productId, event) => {
    event.preventDefault();
    event.stopPropagation();
    await addToCart(productId);
  };

  // Handle wishlist toggle
  const handleWishlistClick = async (productId, event) => {
    event.preventDefault();
    event.stopPropagation();
    await handleWishlistToggle(productId);
  };

  // Filter and search logic
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category.toLowerCase());

      const matchesBrand =
        selectedBrands.length === 0 ||
        selectedBrands.includes(product.brand.toLowerCase());

      const matchesRating = product.rating >= minRating;

      let matchesPrice = true;
      if (selectedPriceRange) {
        const range = priceRanges.find((r) => r.id === selectedPriceRange);
        if (range) {
          matchesPrice =
            product.price >= range.min && product.price <= range.max;
        }
      }

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBrand &&
        matchesPrice &&
        matchesRating
      );
    });

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        filtered.sort((a, b) => b.id - a.id);
        break;
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // Featured - keep original order
        break;
    }

    return filtered;
  }, [
    products,
    searchTerm,
    selectedCategories,
    selectedBrands,
    selectedPriceRange,
    sortBy,
    minRating,
  ]);

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredProducts.length]);

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedPriceRange("");
    setMinRating(0);
    setSearchTerm("");
  };

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    selectedPriceRange ||
    minRating > 0 ||
    searchTerm;

  const goToProduct = (productId) => {
    window.location.href = `/products/${productId}`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Our Products
          </h1>
          <p className="text-lg text-muted-foreground">
            Discover our amazing collection of products
          </p>
        </div>

        {/* Search and Filters Bar */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-96">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center space-x-2 px-4 py-3 border border-border rounded-lg transition-colors ${
                  showFilters || hasActiveFilters
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-card-foreground hover:bg-accent"
                }`}
              >
                <Filter size={20} />
                <span>Filters</span>
                {hasActiveFilters && (
                  <span className="bg-primary-foreground text-primary rounded-full px-2 py-0.5 text-xs font-medium">
                    {[
                      selectedCategories.length,
                      selectedBrands.length,
                      selectedPriceRange ? 1 : 0,
                      minRating > 0 ? 1 : 0,
                      searchTerm ? 1 : 0,
                    ]
                      .filter(Boolean)
                      .reduce((a, b) => a + b, 0)}
                  </span>
                )}
              </button>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-muted-foreground">
                  Sort by:
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Customer Rating</option>
                  <option value="name">Name A-Z</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "grid"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "list"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Results count and active filters */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground">
              Showing {startIndex + 1}-
              {Math.min(endIndex, filteredProducts.length)} of{" "}
              {filteredProducts.length} products
            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  Active filters:
                </span>
                {selectedCategories.map((category) => (
                  <span
                    key={category}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-primary/10 text-primary"
                  >
                    {categories.find((c) => c.id === category)?.name ||
                      category}
                    <button
                      onClick={() => toggleCategory(category)}
                      className="ml-1 hover:text-primary/90"
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
                {selectedBrands.map((brand) => (
                  <span
                    key={brand}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300"
                  >
                    {brands.find((b) => b.id === brand)?.name || brand}
                    <button
                      onClick={() => toggleBrand(brand)}
                      className="ml-1 hover:text-blue-600"
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
                {selectedPriceRange && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300">
                    {priceRanges.find((p) => p.id === selectedPriceRange)?.name}
                    <button
                      onClick={() => setSelectedPriceRange("")}
                      className="ml-1 hover:text-green-600"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}
                {minRating > 0 && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-300">
                    {minRating}+ stars
                    <button
                      onClick={() => setMinRating(0)}
                      className="ml-1 hover:text-purple-600"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}
                <button
                  onClick={clearAllFilters}
                  className="text-xs text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 underline"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Advanced Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 bg-card border border-border rounded-lg p-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Categories */}
                <div>
                  <h3 className="font-medium text-foreground mb-3">
                    Categories
                  </h3>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {categories.map((category) => (
                      <label
                        key={category.id}
                        className="flex items-center space-x-2 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category.id)}
                          onChange={() => toggleCategory(category.id)}
                          className="rounded border-border text-primary focus:ring-primary"
                        />
                        <span className="text-sm text-card-foreground">
                          {category.name} ({category.count})
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Brands */}
                <div>
                  <h3 className="font-medium text-foreground mb-3">
                    Brands
                  </h3>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {brands.map((brand) => (
                      <label
                        key={brand.id}
                        className="flex items-center space-x-2 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand.id)}
                          onChange={() => toggleBrand(brand.id)}
                          className="rounded border-border text-primary focus:ring-primary"
                        />
                        <span className="text-sm text-card-foreground">
                          {brand.name} ({brand.count})
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="font-medium text-foreground mb-3">
                    Price Range
                  </h3>
                  <div className="space-y-2">
                    {priceRanges.map((range) => (
                      <label
                        key={range.id}
                        className="flex items-center space-x-2 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="priceRange"
                          checked={selectedPriceRange === range.id}
                          onChange={() => setSelectedPriceRange(range.id)}
                          className="border-border text-primary focus:ring-primary"
                        />
                        <span className="text-sm text-card-foreground">
                          {range.name}
                        </span>
                      </label>
                    ))}
                    {selectedPriceRange && (
                      <button
                        onClick={() => setSelectedPriceRange("")}
                        className="text-xs text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                      >
                        Clear price filter
                      </button>
                    )}
                  </div>
                </div>

                {/* Rating Filter */}
                <div>
                  <h3 className="font-medium text-foreground mb-3">
                    Minimum Rating
                  </h3>
                  <div className="space-y-2">
                    {[4, 3, 2, 1].map((rating) => (
                      <label
                        key={rating}
                        className="flex items-center space-x-2 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="rating"
                          checked={minRating === rating}
                          onChange={() => setMinRating(rating)}
                          className="border-border text-primary focus:ring-primary"
                        />
                        <div className="flex items-center space-x-1">
                          {[...Array(rating)].map((_, i) => (
                            <Star
                              key={i}
                              size={12}
                              className="text-primary fill-primary"
                            />
                          ))}
                          <span className="text-sm text-card-foreground">
                            & up
                          </span>
                        </div>
                      </label>
                    ))}
                    {minRating > 0 && (
                      <button
                        onClick={() => setMinRating(0)}
                        className="text-xs text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                      >
                        Clear rating filter
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Products Grid/List */}
        {isLoading ? (
          <motion.div
            className={`grid gap-6 ${
              viewMode === "grid"
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "grid-cols-1"
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {Array.from({ length: productsPerPage }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </motion.div>
        ) : currentProducts.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-muted-foreground mb-4">
              <Search size={64} className="mx-auto" />
            </div>
            <h3 className="text-xl font-medium text-foreground mb-2">
              No products found
            </h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or filters
            </p>
            <button
              onClick={clearAllFilters}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg transition-colors"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <motion.div
            className={`grid gap-6 ${
              viewMode === "grid"
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "grid-cols-1"
            }`}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={`${viewMode}-${currentPage}`}
          >
            {currentProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={itemVariants}
                className={`bg-card rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer ${
                  viewMode === "list" ? "flex" : ""
                }`}
                whileHover={{ y: viewMode === "grid" ? -5 : 0 }}
                onClick={() => goToProduct(product.id)}
              >
                <div
                  className={`relative ${
                    viewMode === "list" ? "w-48 flex-shrink-0" : ""
                  }`}
                >
                  <ProductImage
                    src={product.image}
                    alt={product.name}
                    className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
                      viewMode === "list" ? "w-48 h-48" : "w-full h-48"
                    }`}
                  />
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={(e) => handleWishlistClick(product.id, e)}
                      disabled={wishLoading && wishCurrentID === product.id}
                      className={`p-2 bg-card rounded-full shadow-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors disabled:opacity-50 ${
                        isProductInWishlist(product.id) ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
                      }`}
                    >
                      {wishLoading && wishCurrentID === product.id ? (
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <Heart size={16} className={isProductInWishlist(product.id) ? 'fill-current' : ''} />
                      )}
                    </button>
                  </div>
                  {product.originalPrice > product.price && (
                    <div className="absolute top-2 left-2">
                      <span className="bg-red-500 text-primary-foreground text-xs font-bold px-2 py-1 rounded">
                        SALE
                      </span>
                    </div>
                  )}
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <span className="bg-red-500 text-primary-foreground px-3 py-1 rounded-lg font-medium">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>

                <div
                  className={`p-4 flex-1 ${
                    viewMode === "list" ? "flex flex-col justify-between" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded">
                        {product.category}
                      </span>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className={`${
                              i < Math.floor(product.rating)
                                ? "text-primary fill-primary"
                                : "text-muted-foreground/30"
                            }`}
                          />
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">
                          ({product.rating.toFixed(1)})
                        </span>
                      </div>
                    </div>

                    <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                      {product.name}
                    </h3>

                    {viewMode === "list" && (
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {product.description}
                      </p>
                    )}

                    <div className="text-sm text-muted-foreground mb-2">
                      Brand: {product.brand}
                    </div>
                  </div>

                  <div
                    className={`flex items-center justify-between ${
                      viewMode === "list" ? "mt-4" : ""
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-foreground">
                        ${product.price}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => handleAddToCart(product.id, e)}
                      disabled={!product.inStock || (cartLoading && cartCurrentId === product.id)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors font-medium ${
                        product.inStock
                          ? "bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
                          : "bg-muted text-muted-foreground cursor-not-allowed"
                      }`}
                    >
                      {cartLoading && cartCurrentId === product.id ? (
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <ShoppingCart size={16} />
                      )}
                      <span>
                        {cartLoading && cartCurrentId === product.id
                          ? "Adding..."
                          : product.inStock
                          ? "Add"
                          : "Unavailable"
                        }
                      </span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="flex items-center space-x-1 px-4 py-2 border border-border rounded-lg bg-card text-card-foreground hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft size={16} />
                <span>Previous</span>
              </button>

              {/* Page numbers */}
              <div className="flex items-center space-x-1">
                {/* First page */}
                {currentPage > 3 && (
                  <>
                    <button
                      onClick={() => setCurrentPage(1)}
                      className="px-3 py-2 rounded-lg transition-colors bg-card text-card-foreground hover:bg-accent border border-border cursor-pointer"
                    >
                      1
                    </button>
                    {currentPage > 4 && (
                      <span className="px-2 text-muted-foreground">
                        ...
                      </span>
                    )}
                  </>
                )}

                {/* Current page and neighbors */}
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }

                  if (pageNum < 1 || pageNum > totalPages) return null;

                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`px-3 py-2 rounded-lg transition-colors ${
                        pageNum === currentPage
                          ? "bg-primary text-primary-foreground"
                          : "bg-card text-card-foreground hover:bg-accent border border-border cursor-pointer"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                }).filter(Boolean)}

                {/* Last page */}
                {currentPage < totalPages - 2 && (
                  <>
                    {currentPage < totalPages - 3 && (
                      <span className="px-2 text-muted-foreground">
                        ...
                      </span>
                    )}
                    <button
                      onClick={() => setCurrentPage(totalPages)}
                      className="px-3 py-2 rounded-lg transition-colors bg-card text-card-foreground hover:bg-accent border border-border cursor-pointer"
                    >
                      {totalPages}
                    </button>
                  </>
                )}
              </div>

              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className="flex items-center space-x-1 px-4 py-2 border border-border rounded-lg bg-card text-card-foreground hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="text-sm text-muted-foreground">
              {filteredProducts.length} total products
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
