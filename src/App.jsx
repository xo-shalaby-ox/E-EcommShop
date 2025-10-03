import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Layout from "./Components/layout/Layout";
import CartContextProvider from "./Context/cartContext/CartContext";
import { ThemeProvider } from "./Context/themeContext/ThemeContext";
import UserContextProvider from "./Context/userContext/UserContext";
import WishlistContextProvider from "./Context/wishlistContext/WishlistContext";
import Login from "./Pages/Authentication/login/Login";
import Signup from "./Pages/Authentication/signup/Signup";
import ForgotPassword from "./Pages/Authentication/ForgotPassword/ForgotPassword";
import ResetPassword from "./Pages/Authentication/ResetPassword/ResetPassword";
import Home from "./Pages/home/Home";
import NotFound from "./Pages/NotFound/NotFound";
import Products from "./Pages/Products/Products";
import ProductDetail from "./Pages/ProductDetail/ProductDetail";
import Categories from "./Pages/Categories/Categories";
import Brands from "./Pages/Brands/Brands";
import Cart from "./Pages/Cart/Cart";
import Wishlist from "./Pages/Wishlist/Wishlist";
import Profile from "./Pages/Profile/Profile";
import Orders from "./Pages/Orders/Orders";
import Checkout from "./Pages/Checkout/Checkout";
import Settings from "./Pages/Settings/Settings";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <ThemeProvider>
      <UserContextProvider>
        <QueryClientProvider client={queryClient}>
          <CartContextProvider>
            <WishlistContextProvider>
              <BrowserRouter>
                <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
                  <Routes>
                    <Route path="/" element={<Layout />}>
                      <Route index element={<Home />} />
                      <Route path="products" element={<Products />} />
                      <Route path="products/:id" element={<ProductDetail />} />
                      <Route path="categories" element={<Categories />} />
                      <Route path="brands" element={<Brands />} />
                      <Route path="cart" element={<Cart />} />
                      <Route path="checkout" element={<Checkout />} />
                      <Route path="wishlist" element={<Wishlist />} />
                      <Route path="profile" element={<Profile />} />
                      <Route path="settings" element={<Settings />} />
                      <Route path="orders" element={<Orders />} />
                      <Route path="login" element={<Login />} />
                      <Route path="signup" element={<Signup />} />
                      <Route path="forgot-password" element={<ForgotPassword />} />
                      <Route path="reset-password" element={<ResetPassword />} />
                      <Route path="*" element={<NotFound />} />
                    </Route>
                  </Routes>
                  <Toaster richColors theme="system" />
                </div>
              </BrowserRouter>
            </WishlistContextProvider>
          </CartContextProvider>
          <ReactQueryDevtools />
        </QueryClientProvider>
      </UserContextProvider>
    </ThemeProvider>
  );
}

export default App;
