import { motion } from "framer-motion";
import { Package, Calendar, DollarSign, Truck, CheckCircle, ArrowRight, Loader2, MapPin, CreditCard, Banknote } from "lucide-react";
import { useState, useEffect, useContext } from "react";
import { ordersAPI } from "../../services/api";
import { userContext } from "@/Context/userContext/UserContext";
import { toast } from "sonner";

export default function Orders() {
  const { userId } = useContext(userContext);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!userId) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const response = await ordersAPI.getUserOrders(userId);
        if (response.data) {
          setOrders(response.data);
        }
      } catch (error) {
        console.error("Error fetching orders:", error);
        toast.error("Failed to load orders");
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [userId]);

  if (!userId) {
    return (
      <div className="min-h-screen bg-background py-16 px-4 flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-4">Login Required</h2>
          <p className="text-muted-foreground mb-6">Please login to view your orders</p>
          <a
            href="/login"
            className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <Package className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4 text-foreground">My Orders</h1>
          <p className="text-muted-foreground">
            Track and manage your order history
          </p>
        </motion.div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
          </div>
        ) : orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border rounded-2xl p-8 text-center"
          >
            <div className="max-w-md mx-auto">
              <div className="p-4 bg-primary/10 rounded-full inline-flex mb-6">
                <Package className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold mb-4 text-card-foreground">No Orders Yet</h2>
              <p className="text-muted-foreground mb-6">
                When you make your first purchase, your orders will appear here.
                Start shopping to see your order history.
              </p>
              <a
                href="/products"
                className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                <span className="font-medium">Start Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, index) => (
              <motion.div
                key={order.id || order._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 shadow-lg"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                      <Package className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-card-foreground">Order #{order.id}</h3>
                      <p className="text-sm text-muted-foreground flex items-center space-x-2 mt-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(order.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}</span>
                      </p>
                      <div className="mt-2 space-y-1">
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span className="line-clamp-1">{order.shippingAddress?.details}, {order.shippingAddress?.city}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          {order.paymentMethodType === 'card' ? (
                            <CreditCard className="w-4 h-4" />
                          ) : (
                            <Banknote className="w-4 h-4" />
                          )}
                          <span className="capitalize">{order.paymentMethodType} Payment</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-5 h-5 text-green-500" />
                      <span className="text-2xl font-bold text-card-foreground">{order.totalOrderPrice} EGP</span>
                    </div>
                    <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-accent">
                      {order.isDelivered ? (
                        <>
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm font-medium text-green-600">Delivered</span>
                        </>
                      ) : (
                        <>
                          <Truck className="w-4 h-4 text-blue-500" />
                          <span className="text-sm font-medium text-blue-600">In Transit</span>
                        </>
                      )}
                    </div>
                    {order.isPaid && (
                      <span className="text-xs px-2 py-1 bg-green-500/20 text-green-600 rounded-full">
                        Paid
                      </span>
                    )}
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {order.cartItems?.length || 0} {order.cartItems?.length === 1 ? 'item' : 'items'}
                      </p>
                      <div className="flex -space-x-2">
                        {order.cartItems?.slice(0, 3).map((item, idx) => (
                          <img
                            key={idx}
                            src={item.product?.imageCover}
                            alt={item.product?.title}
                            className="w-10 h-10 rounded-lg border-2 border-card object-cover"
                          />
                        ))}
                        {order.cartItems?.length > 3 && (
                          <div className="w-10 h-10 rounded-lg border-2 border-card bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
                            +{order.cartItems.length - 3}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}