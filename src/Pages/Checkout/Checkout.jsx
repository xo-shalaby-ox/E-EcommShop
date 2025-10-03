import { motion } from "framer-motion";
import { MapPin, CreditCard, Banknote, Loader2, ShoppingBag, Check } from "lucide-react";
import { useState, useEffect, useContext } from "react";
import { CartContext } from "@/Context/cartContext/CartContext";
import { ordersAPI, addressesAPI } from "../../services/api";
import { toast } from "sonner";
import { useFormik } from "formik";
import * as yup from "yup";

const addressSchema = yup.object().shape({
  details: yup.string().required("Address details are required"),
  phone: yup.string().matches(/^01[0125][0-9]{8}$/, "Invalid Egyptian phone number").required("Phone is required"),
  city: yup.string().required("City is required"),
});

export default function Checkout() {
  const { cartId, cartDetails } = useContext(CartContext);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [useNewAddress, setUseNewAddress] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingAddresses, setIsLoadingAddresses] = useState(true);

  useEffect(() => {
    const fetchAddresses = async () => {
      setIsLoadingAddresses(true);
      try {
        const response = await addressesAPI.getAll();
        if (response.data?.status === "success") {
          setSavedAddresses(response.data.data);
          if (response.data.data.length > 0 && !selectedAddress) {
            setSelectedAddress(response.data.data[0]);
          }
        }
      } catch (error) {
        console.error("Error fetching addresses:", error);
      } finally {
        setIsLoadingAddresses(false);
      }
    };

    fetchAddresses();
  }, []);

  const formik = useFormik({
    initialValues: {
      details: "",
      phone: "",
      city: "",
    },
    validationSchema: addressSchema,
    onSubmit: async (values) => {
      await handleCheckout(values);
    },
  });

  const handleCheckout = async (shippingAddress) => {
    if (!cartId) {
      toast.error("No cart found");
      return;
    }

    setIsLoading(true);
    try {
      if (paymentMethod === "cash") {
        const response = await ordersAPI.createCashOrder(cartId, shippingAddress);
        if (response.data?.status === "success") {
          toast.success("Order placed successfully!");
          setTimeout(() => {
            window.location.href = "/orders";
          }, 1000);
        }
      } else {
        // Card payment - redirect to Stripe
        const url = window.location.origin;
        const response = await ordersAPI.checkoutSession(cartId, url, shippingAddress);
        if (response.data?.status === "success") {
          window.location.href = response.data.session.url;
        }
      }
    } catch (error) {
      console.error("Checkout error:", error);
      toast.error(error.response?.data?.message || "Failed to complete checkout");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlaceOrder = () => {
    if (useNewAddress) {
      formik.handleSubmit();
    } else {
      if (!selectedAddress) {
        toast.error("Please select a shipping address");
        return;
      }
      handleCheckout({
        details: selectedAddress.details,
        phone: selectedAddress.phone,
        city: selectedAddress.city,
      });
    }
  };

  if (!cartDetails || cartDetails.products?.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16 px-4 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Your cart is empty</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Add some products to your cart before checkout</p>
          <a
            href="/products"
            className="inline-block px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
          >
            Browse Products
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">Checkout</h1>
          <p className="text-gray-600 dark:text-gray-400">Complete your order</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Payment Method */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Payment Method</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => setPaymentMethod("cash")}
                  className={`flex items-center space-x-3 p-4 border-2 rounded-lg transition-all ${
                    paymentMethod === "cash"
                      ? "border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20"
                      : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === "cash" ? "border-yellow-500" : "border-gray-300 dark:border-gray-600"
                  }`}>
                    {paymentMethod === "cash" && (
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    )}
                  </div>
                  <Banknote className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                  <div className="text-left">
                    <div className="font-semibold text-gray-900 dark:text-white">Cash on Delivery</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Pay when you receive</div>
                  </div>
                </button>

                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`flex items-center space-x-3 p-4 border-2 rounded-lg transition-all ${
                    paymentMethod === "card"
                      ? "border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20"
                      : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === "card" ? "border-yellow-500" : "border-gray-300 dark:border-gray-600"
                  }`}>
                    {paymentMethod === "card" && (
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    )}
                  </div>
                  <CreditCard className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                  <div className="text-left">
                    <div className="font-semibold text-gray-900 dark:text-white">Card Payment</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Pay online securely</div>
                  </div>
                </button>
              </div>
            </motion.div>

            {/* Shipping Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Shipping Address</h2>
                {savedAddresses.length > 0 && !useNewAddress && (
                  <button
                    onClick={() => setUseNewAddress(true)}
                    className="text-yellow-500 hover:text-yellow-600 text-sm font-medium"
                  >
                    Add New Address
                  </button>
                )}
              </div>

              {isLoadingAddresses ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin text-yellow-500" />
                </div>
              ) : savedAddresses.length === 0 || useNewAddress ? (
                <form className="space-y-4">
                  {useNewAddress && savedAddresses.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setUseNewAddress(false)}
                      className="text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 text-sm mb-2"
                    >
                      ← Use saved address
                    </button>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Address Details
                    </label>
                    <input
                      type="text"
                      {...formik.getFieldProps("details")}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="Street address, apartment number, etc."
                    />
                    {formik.touched.details && formik.errors.details && (
                      <p className="mt-1 text-sm text-red-500">{formik.errors.details}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      {...formik.getFieldProps("city")}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="City"
                    />
                    {formik.touched.city && formik.errors.city && (
                      <p className="mt-1 text-sm text-red-500">{formik.errors.city}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      {...formik.getFieldProps("phone")}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="01012345678"
                    />
                    {formik.touched.phone && formik.errors.phone && (
                      <p className="mt-1 text-sm text-red-500">{formik.errors.phone}</p>
                    )}
                  </div>
                </form>
              ) : (
                <div className="space-y-3">
                  {savedAddresses.map((address) => (
                    <button
                      key={address._id}
                      onClick={() => setSelectedAddress(address)}
                      className={`w-full text-left p-4 border-2 rounded-lg transition-all ${
                        selectedAddress?._id === address._id
                          ? "border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20"
                          : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          selectedAddress?._id === address._id ? "border-yellow-500" : "border-gray-300 dark:border-gray-600"
                        }`}>
                          {selectedAddress?._id === address._id && (
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900 dark:text-white">{address.name}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">{address.details}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{address.city}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{address.phone}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-20">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Order Summary</h2>

              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {cartDetails.products?.map((item) => (
                  <div key={item._id} className="flex items-center space-x-3">
                    <img
                      src={item.product?.imageCover}
                      alt={item.product?.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {item.product?.title}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Qty: {item.count}</p>
                    </div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {item.price * item.count} EGP
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-2">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal</span>
                  <span>{cartDetails.totalCartPrice} EGP</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white pt-2 border-t border-gray-200 dark:border-gray-700">
                  <span>Total</span>
                  <span>{cartDetails.totalCartPrice} EGP</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={isLoading}
                className="w-full mt-6 flex items-center justify-center space-x-2 bg-yellow-500 text-white py-3 rounded-lg hover:bg-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Check size={20} />
                    <span>Place Order</span>
                  </>
                )}
              </button>

              <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-4">
                By placing your order, you agree to our terms and conditions
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
