import { userContext } from "@/Context/userContext/UserContext";
import { ShoppingBag, Star, Truck, ArrowRight, Zap, Shield, Users, Package, Award, TrendingUp } from "lucide-react";
import { useContext } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const { userLogin, userName } = useContext(userContext);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  const features = [
    {
      icon: ShoppingBag,
      title: "Quality Products",
      description: "Carefully curated selection of high-quality products from trusted brands.",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Quick and reliable shipping to get your orders to you as fast as possible.",
    },
    {
      icon: Shield,
      title: "Secure Shopping",
      description: "Advanced security measures to protect your personal and payment information.",
    },
  ];

  const stats = [
    { icon: Users, value: "50K+", label: "Happy Customers" },
    { icon: Package, value: "100K+", label: "Products Sold" },
    { icon: Award, value: "98%", label: "Satisfaction Rate" },
    { icon: TrendingUp, value: "24/7", label: "Customer Support" },
  ];

  return (
    <div className="relative overflow-hidden bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-background">
        <div className="absolute inset-0 bg-primary/5 opacity-50" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            className="text-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold mb-6 text-foreground"
            >
              Welcome to{" "}
              <span className="text-primary">
                EcommShop
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Discover amazing products at unbeatable prices. Shop with confidence
              and enjoy fast, reliable delivery with our premium e-commerce experience.
            </motion.p>

            {userLogin ? (
              <motion.div variants={itemVariants} className="space-y-6">
                <motion.p
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-2xl text-foreground"
                >
                  Welcome back,{" "}
                  <span className="font-bold text-primary">
                    {userName}
                  </span>
                  !
                </motion.p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <a
                    href="/products"
                    className="inline-flex items-center space-x-3 bg-primary text-primary-foreground px-10 py-4 rounded-xl text-lg font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <ShoppingBag size={24} />
                    <span>Start Shopping</span>
                    <ArrowRight size={20} />
                  </a>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <a
                    href="/signup"
                    className="inline-flex items-center space-x-3 bg-primary text-primary-foreground px-10 py-4 rounded-xl text-lg font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <Star size={24} />
                    <span>Get Started</span>
                    <ArrowRight size={20} />
                  </a>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <a
                    href="/login"
                    className="inline-flex items-center space-x-3 border-2 border-primary text-primary px-10 py-4 rounded-xl text-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <Zap size={24} />
                    <span>Sign In</span>
                  </a>
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Why Choose EcommShop?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We provide the best shopping experience with top-quality products
              and exceptional service that exceeds your expectations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="relative group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  whileHover={{ y: -10 }}
                >
                  <div className="relative p-8 bg-background rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-border group-hover:border-primary/50">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="text-primary" size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4 text-center">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-center leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  className="relative group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="p-6 bg-background rounded-xl shadow-sm border border-border group-hover:shadow-lg transition-all duration-300">
                    <div className="flex items-center justify-center mb-4">
                      <Icon className="text-primary" size={32} />
                    </div>
                    <div className="text-3xl font-bold text-foreground mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Ready to Start Shopping?
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Join thousands of satisfied customers and discover your next favorite product today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href="/products"
                  className="inline-flex items-center space-x-3 bg-primary text-primary-foreground px-10 py-4 rounded-xl text-lg font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <ShoppingBag size={24} />
                  <span>Browse Products</span>
                  <ArrowRight size={20} />
                </a>
              </motion.div>

              {!userLogin && (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <a
                    href="/signup"
                    className="inline-flex items-center space-x-3 border-2 border-primary text-primary px-10 py-4 rounded-xl text-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <Star size={24} />
                    <span>Create Account</span>
                  </a>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}