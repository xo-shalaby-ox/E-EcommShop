import axios from "axios";

const API_BASE = "https://ecommerce.routemisr.com/api/v1";

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE,
});

// Add token to requests if available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("userToken");
  if (token) {
    config.headers.token = token;
  }
  return config;
});

// ============ CATEGORIES ============
export const categoriesAPI = {
  getAll: (params = {}) => apiClient.get("/categories", { params }),
  getById: (id) => apiClient.get(`/categories/${id}`),
  getSubcategories: (categoryId) =>
    apiClient.get(`/categories/${categoryId}/subcategories`),
};

// ============ SUBCATEGORIES ============
export const subcategoriesAPI = {
  getAll: (params = {}) => apiClient.get("/subcategories", { params }),
  getById: (id) => apiClient.get(`/subcategories/${id}`),
};

// ============ BRANDS ============
export const brandsAPI = {
  getAll: (params = {}) => apiClient.get("/brands", { params }),
  getById: (id) => apiClient.get(`/brands/${id}`),
};

// ============ PRODUCTS ============
export const productsAPI = {
  getAll: (params = {}) => apiClient.get("/products", { params }),
  getById: (id) => apiClient.get(`/products/${id}`),
};

// ============ AUTHENTICATION ============
export const authAPI = {
  signup: (data) => apiClient.post("/auth/signup", data),
  signin: (data) => apiClient.post("/auth/signin", data),
  forgotPassword: (email) =>
    apiClient.post("/auth/forgotPasswords", { email }),
  verifyResetCode: (resetCode) =>
    apiClient.post("/auth/verifyResetCode", { resetCode }),
  resetPassword: (data) => apiClient.put("/auth/resetPassword", data),
  verifyToken: () => apiClient.get("/auth/verifyToken"),
};

// ============ USER ============
export const userAPI = {
  updatePassword: (data) => apiClient.put("/users/changeMyPassword", data),
  updateProfile: (data) => apiClient.put("/users/updateMe", data),
  getAllUsers: (params = {}) => apiClient.get("/users", { params }),
};

// ============ WISHLIST ============
export const wishlistAPI = {
  getWishlist: () => apiClient.get("/wishlist"),
  addToWishlist: (productId) => apiClient.post("/wishlist", { productId }),
  removeFromWishlist: (productId) =>
    apiClient.delete(`/wishlist/${productId}`),
};

// ============ ADDRESSES ============
export const addressesAPI = {
  getAll: () => apiClient.get("/addresses"),
  getById: (id) => apiClient.get(`/addresses/${id}`),
  create: (data) => apiClient.post("/addresses", data),
  delete: (id) => apiClient.delete(`/addresses/${id}`),
};

// ============ CART ============
export const cartAPI = {
  getCart: () => apiClient.get("/cart"),
  addToCart: (productId) => apiClient.post("/cart", { productId }),
  updateQuantity: (productId, count) =>
    apiClient.put(`/cart/${productId}`, { count }),
  removeFromCart: (productId) => apiClient.delete(`/cart/${productId}`),
  clearCart: () => apiClient.delete("/cart"),
};

// ============ ORDERS ============
export const ordersAPI = {
  createCashOrder: (cartId, shippingAddress) =>
    apiClient.post(`/orders/${cartId}`, { shippingAddress }),
  getAllOrders: () => apiClient.get("/orders"),
  getUserOrders: (userId) => apiClient.get(`/orders/user/${userId}`),
  checkoutSession: (cartId, url, shippingAddress) =>
    apiClient.post(`/orders/checkout-session/${cartId}?url=${url}`, {
      shippingAddress,
    }),
};

export default apiClient;
