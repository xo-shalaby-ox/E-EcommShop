export const mockProducts = [
  {
    id: 1,
    name: "Apple iPhone 15 Pro",
    description: "The most advanced iPhone ever with powerful A17 Pro chip, titanium design, and amazing camera system.",
    price: 999,
    originalPrice: 1099,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&h=400&fit=crop"
    ],
    rating: 4.8,
    reviews: 2847,
    category: "Electronics",
    subcategory: "Smartphones",
    brand: "Apple",
    inStock: true,
    stockCount: 15,
    tags: ["new", "popular", "premium"],
    features: [
      "A17 Pro chip with 6-core GPU",
      "48MP Main camera with 2x Telephoto",
      "Titanium design",
      "Action Button",
      "USB-C connector"
    ],
    specifications: {
      display: "6.1-inch Super Retina XDR",
      storage: "128GB",
      color: "Natural Titanium",
      weight: "187 grams"
    }
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra",
    description: "Ultimate mobile experience with S Pen, 200MP camera, and AI-powered features.",
    price: 1199,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 1923,
    category: "Electronics",
    subcategory: "Smartphones",
    brand: "Samsung",
    inStock: true,
    stockCount: 8,
    tags: ["new", "ai-powered"],
    features: [
      "200MP main camera",
      "S Pen included",
      "AI photo editing",
      "120Hz Dynamic AMOLED display",
      "5000mAh battery"
    ],
    specifications: {
      display: "6.8-inch Dynamic AMOLED 2X",
      storage: "256GB",
      color: "Titanium Black",
      weight: "232 grams"
    }
  },
  {
    id: 3,
    name: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise cancellation with premium sound quality and 30-hour battery life.",
    price: 349,
    originalPrice: 399,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop"
    ],
    rating: 4.9,
    reviews: 5672,
    category: "Electronics",
    subcategory: "Audio",
    brand: "Sony",
    inStock: true,
    stockCount: 23,
    tags: ["bestseller", "premium"],
    features: [
      "Industry-leading noise cancellation",
      "30-hour battery life",
      "Quick charge (3 min = 3 hours)",
      "Multipoint connection",
      "Speak-to-chat technology"
    ],
    specifications: {
      type: "Over-ear wireless",
      driver: "30mm",
      frequency: "4Hz-40kHz",
      weight: "250 grams"
    }
  },
  {
    id: 4,
    name: "MacBook Air M2",
    description: "Supercharged by M2 chip. Incredibly thin and light with up to 18 hours of battery life.",
    price: 1099,
    originalPrice: 1199,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop"
    ],
    rating: 4.6,
    reviews: 3421,
    category: "Electronics",
    subcategory: "Laptops",
    brand: "Apple",
    inStock: true,
    stockCount: 12,
    tags: ["new", "lightweight"],
    features: [
      "Apple M2 chip",
      "13.6-inch Liquid Retina display",
      "Up to 18 hours battery life",
      "1080p FaceTime HD camera",
      "MagSafe charging"
    ],
    specifications: {
      processor: "Apple M2",
      memory: "8GB unified memory",
      storage: "256GB SSD",
      display: "13.6-inch Liquid Retina"
    }
  },
  {
    id: 5,
    name: "Nike Air Max 270",
    description: "Lifestyle shoe with Max Air unit in the heel and comfortable mesh upper.",
    price: 150,
    originalPrice: 180,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop"
    ],
    rating: 4.4,
    reviews: 8934,
    category: "Fashion",
    subcategory: "Shoes",
    brand: "Nike",
    inStock: true,
    stockCount: 45,
    tags: ["popular", "comfortable"],
    features: [
      "Max Air unit in heel",
      "Breathable mesh upper",
      "Durable rubber outsole",
      "Padded collar",
      "Multiple colorways"
    ],
    specifications: {
      material: "Mesh and synthetic",
      sole: "Rubber",
      closure: "Lace-up",
      style: "Lifestyle"
    }
  },
  {
    id: 6,
    name: "Adidas Ultraboost 22",
    description: "Running shoes with responsive BOOST midsole and Primeknit upper for ultimate comfort.",
    price: 180,
    originalPrice: 200,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop"
    ],
    rating: 4.5,
    reviews: 6745,
    category: "Fashion",
    subcategory: "Shoes",
    brand: "Adidas",
    inStock: true,
    stockCount: 32,
    tags: ["running", "comfort"],
    features: [
      "BOOST midsole technology",
      "Primeknit upper",
      "Continental rubber outsole",
      "Torsion System",
      "OrthoLite sockliner"
    ],
    specifications: {
      material: "Primeknit textile",
      sole: "Continental rubber",
      drop: "10mm",
      weight: "310g"
    }
  },
  {
    id: 7,
    name: "Levi's 501 Original Jeans",
    description: "The original blue jean since 1873. Straight fit with button fly and classic styling.",
    price: 89,
    originalPrice: 110,
    image: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop"
    ],
    rating: 4.3,
    reviews: 12456,
    category: "Fashion",
    subcategory: "Clothing",
    brand: "Levi's",
    inStock: true,
    stockCount: 67,
    tags: ["classic", "durable"],
    features: [
      "100% cotton denim",
      "Button fly",
      "Straight fit",
      "Classic 5-pocket styling",
      "Shrink-to-fit"
    ],
    specifications: {
      material: "100% Cotton",
      fit: "Straight",
      rise: "Mid-rise",
      closure: "Button fly"
    }
  },
  {
    id: 8,
    name: "KitchenAid Stand Mixer",
    description: "Professional-grade stand mixer with 10 speeds and multiple attachments for all your baking needs.",
    price: 379,
    originalPrice: 429,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1585515656875-4b8444f68c1b?w=400&h=400&fit=crop"
    ],
    rating: 4.8,
    reviews: 4532,
    category: "Home",
    subcategory: "Kitchen",
    brand: "KitchenAid",
    inStock: true,
    stockCount: 18,
    tags: ["premium", "professional"],
    features: [
      "10-speed motor",
      "5-quart stainless steel bowl",
      "Tilt-head design",
      "Multiple attachments included",
      "Planetary mixing action"
    ],
    specifications: {
      capacity: "5 quarts",
      speeds: "10",
      power: "325 watts",
      dimensions: "14.1 x 8.7 x 14 inches"
    }
  },
  {
    id: 9,
    name: "Dyson V15 Detect Vacuum",
    description: "Cordless vacuum with laser detection technology and powerful suction for deep cleaning.",
    price: 649,
    originalPrice: 749,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 3267,
    category: "Home",
    subcategory: "Appliances",
    brand: "Dyson",
    inStock: true,
    stockCount: 9,
    tags: ["innovative", "cordless"],
    features: [
      "Laser dust detection",
      "60 minutes run time",
      "5-stage filtration",
      "LCD screen",
      "Versatile cleaning tools"
    ],
    specifications: {
      type: "Cordless stick",
      runtime: "60 minutes",
      bin_capacity: "0.76 liters",
      weight: "3.1 kg"
    }
  },
  {
    id: 10,
    name: "Instant Pot Duo 7-in-1",
    description: "Multi-functional pressure cooker that combines 7 kitchen appliances in one.",
    price: 89,
    originalPrice: 119,
    image: "https://images.unsplash.com/photo-1585515656875-4b8444f68c1b?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1585515656875-4b8444f68c1b?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop"
    ],
    rating: 4.6,
    reviews: 23789,
    category: "Home",
    subcategory: "Kitchen",
    brand: "Instant Pot",
    inStock: true,
    stockCount: 41,
    tags: ["bestseller", "versatile"],
    features: [
      "7-in-1 functionality",
      "6-quart capacity",
      "14 safety features",
      "10+ proven safety mechanisms",
      "Free app with 1900+ recipes"
    ],
    specifications: {
      capacity: "6 quarts",
      functions: "7-in-1",
      power: "1000 watts",
      dimensions: "13 x 12.2 x 12.5 inches"
    }
  },
  {
    id: 11,
    name: "PlayStation 5 Console",
    description: "Next-generation gaming console with 4K gaming, ray tracing, and ultra-fast SSD.",
    price: 499,
    originalPrice: 499,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&h=400&fit=crop"
    ],
    rating: 4.9,
    reviews: 8934,
    category: "Electronics",
    subcategory: "Gaming",
    brand: "Sony",
    inStock: false,
    stockCount: 0,
    tags: ["gaming", "next-gen"],
    features: [
      "4K gaming up to 120fps",
      "Ray tracing support",
      "Ultra-fast SSD",
      "3D audio technology",
      "DualSense wireless controller"
    ],
    specifications: {
      cpu: "AMD Zen 2",
      gpu: "AMD RDNA 2",
      memory: "16GB GDDR6",
      storage: "825GB SSD"
    }
  },
  {
    id: 12,
    name: "Nintendo Switch OLED",
    description: "Hybrid gaming console with vibrant OLED screen for handheld and docked play.",
    price: 349,
    originalPrice: 349,
    image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 5672,
    category: "Electronics",
    subcategory: "Gaming",
    brand: "Nintendo",
    inStock: true,
    stockCount: 27,
    tags: ["portable", "family-friendly"],
    features: [
      "7-inch OLED screen",
      "Enhanced audio",
      "Wide adjustable stand",
      "64GB internal storage",
      "Joy-Con controllers included"
    ],
    specifications: {
      screen: "7-inch OLED",
      storage: "64GB",
      battery: "4.5-9 hours",
      dimensions: "4.0 x 9.5 x 0.55 inches"
    }
  },
  {
    id: 13,
    name: "Canon EOS R6 Mark II",
    description: "Full-frame mirrorless camera with 24.2MP sensor and advanced autofocus system.",
    price: 2499,
    originalPrice: 2699,
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1495121553079-4c61bcce1894?w=400&h=400&fit=crop"
    ],
    rating: 4.8,
    reviews: 1234,
    category: "Electronics",
    subcategory: "Cameras",
    brand: "Canon",
    inStock: true,
    stockCount: 5,
    tags: ["professional", "photography"],
    features: [
      "24.2MP full-frame sensor",
      "40fps burst shooting",
      "8K video recording",
      "In-body image stabilization",
      "Dual pixel autofocus"
    ],
    specifications: {
      sensor: "24.2MP CMOS",
      video: "8K 30p / 4K 60p",
      autofocus: "1053 points",
      battery: "760 shots"
    }
  },
  {
    id: 14,
    name: "Apple Watch Series 9",
    description: "Advanced smartwatch with health monitoring, fitness tracking, and seamless iPhone integration.",
    price: 399,
    originalPrice: 429,
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop"
    ],
    rating: 4.6,
    reviews: 7890,
    category: "Electronics",
    subcategory: "Wearables",
    brand: "Apple",
    inStock: true,
    stockCount: 33,
    tags: ["health", "smartwatch"],
    features: [
      "S9 SiP processor",
      "Double tap gesture",
      "Blood oxygen monitoring",
      "ECG readings",
      "Always-on Retina display"
    ],
    specifications: {
      display: "45mm Retina LTPO OLED",
      storage: "64GB",
      connectivity: "GPS + Cellular",
      battery: "Up to 18 hours"
    }
  },
  {
    id: 15,
    name: "Samsung 65\" 4K Smart TV",
    description: "Premium QLED TV with quantum dot technology and smart features for immersive entertainment.",
    price: 1299,
    originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1461151304267-38535e780c79?w=400&h=400&fit=crop"
    ],
    rating: 4.5,
    reviews: 4567,
    category: "Electronics",
    subcategory: "TVs",
    brand: "Samsung",
    inStock: true,
    stockCount: 8,
    tags: ["large-screen", "4k"],
    features: [
      "Quantum Dot technology",
      "4K UHD resolution",
      "HDR10+ support",
      "Smart TV with Tizen OS",
      "Voice control compatible"
    ],
    specifications: {
      size: "65 inches",
      resolution: "3840 x 2160",
      refresh_rate: "120Hz",
      connectivity: "4 HDMI, 2 USB"
    }
  },
  {
    id: 16,
    name: "Fitbit Charge 5",
    description: "Advanced fitness tracker with built-in GPS, heart rate monitoring, and health insights.",
    price: 149,
    originalPrice: 179,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop"
    ],
    rating: 4.3,
    reviews: 9876,
    category: "Electronics",
    subcategory: "Wearables",
    brand: "Fitbit",
    inStock: true,
    stockCount: 56,
    tags: ["fitness", "health"],
    features: [
      "Built-in GPS",
      "24/7 heart rate monitoring",
      "Sleep score tracking",
      "Stress management tools",
      "6+ day battery life"
    ],
    specifications: {
      display: "AMOLED color display",
      battery: "7 days",
      water_resistance: "50 meters",
      sensors: "GPS, Heart rate, SpO2"
    }
  },
  {
    id: 17,
    name: "Bose QuietComfort Earbuds",
    description: "True wireless earbuds with world-class noise cancellation and premium sound quality.",
    price: 279,
    originalPrice: 329,
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop"
    ],
    rating: 4.4,
    reviews: 3456,
    category: "Electronics",
    subcategory: "Audio",
    brand: "Bose",
    inStock: true,
    stockCount: 29,
    tags: ["wireless", "noise-cancelling"],
    features: [
      "World-class noise cancellation",
      "6 hours + 12 hours with case",
      "Weather and sweat resistant",
      "Touch controls",
      "Secure fit"
    ],
    specifications: {
      type: "True wireless",
      battery: "6+12 hours",
      connectivity: "Bluetooth 5.1",
      water_resistance: "IPX4"
    }
  },
  {
    id: 18,
    name: "The North Face Venture Jacket",
    description: "Waterproof and breathable rain jacket perfect for outdoor adventures and urban wear.",
    price: 99,
    originalPrice: 129,
    image: "https://images.unsplash.com/photo-1544966503-7cc4ac882d5d?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1544966503-7cc4ac882d5d?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop"
    ],
    rating: 4.2,
    reviews: 2345,
    category: "Fashion",
    subcategory: "Clothing",
    brand: "The North Face",
    inStock: true,
    stockCount: 38,
    tags: ["outdoor", "waterproof"],
    features: [
      "DryVent waterproof technology",
      "Packable into hand pocket",
      "Adjustable hood",
      "Elastic cuffs",
      "Reflective logos"
    ],
    specifications: {
      material: "Nylon with DryVent",
      waterproof: "Yes",
      breathable: "Yes",
      packable: "Yes"
    }
  },
  {
    id: 19,
    name: "Patagonia Better Sweater",
    description: "Cozy fleece pullover made from recycled polyester for sustainable warmth and comfort.",
    price: 119,
    originalPrice: 149,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1544966503-7cc4ac882d5d?w=400&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 5432,
    category: "Fashion",
    subcategory: "Clothing",
    brand: "Patagonia",
    inStock: true,
    stockCount: 44,
    tags: ["sustainable", "cozy"],
    features: [
      "Made from recycled polyester",
      "Quarter-zip pullover",
      "Kangaroo handwarmer pocket",
      "Stand-up collar",
      "Fair Trade Certified"
    ],
    specifications: {
      material: "100% recycled polyester",
      fit: "Regular",
      sustainability: "Fair Trade Certified",
      care: "Machine washable"
    }
  },
  {
    id: 20,
    name: "IKEA Ektorp Sofa",
    description: "Classic 3-seat sofa with removable and washable covers, perfect for any living room.",
    price: 379,
    originalPrice: 429,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop"
    ],
    rating: 4.1,
    reviews: 7654,
    category: "Home",
    subcategory: "Furniture",
    brand: "IKEA",
    inStock: true,
    stockCount: 12,
    tags: ["furniture", "comfortable"],
    features: [
      "Removable and washable covers",
      "High back for neck support",
      "Deep seat for relaxation",
      "10-year limited warranty",
      "Easy to assemble"
    ],
    specifications: {
      seats: "3",
      dimensions: "218x88x88 cm",
      frame: "Solid wood",
      filling: "High resilience foam"
    }
  }
];

export const categories = [
  { id: 'electronics', name: 'Electronics', count: 8 },
  { id: 'fashion', name: 'Fashion', count: 5 },
  { id: 'home', name: 'Home', count: 4 },
  { id: 'sports', name: 'Sports', count: 3 }
];

export const brands = [
  { id: 'apple', name: 'Apple', count: 3 },
  { id: 'samsung', name: 'Samsung', count: 2 },
  { id: 'sony', name: 'Sony', count: 2 },
  { id: 'nike', name: 'Nike', count: 1 },
  { id: 'adidas', name: 'Adidas', count: 1 },
  { id: 'others', name: 'Others', count: 11 }
];

export const priceRanges = [
  { id: 'under-100', name: 'Under $100', min: 0, max: 100 },
  { id: '100-300', name: '$100 - $300', min: 100, max: 300 },
  { id: '300-500', name: '$300 - $500', min: 300, max: 500 },
  { id: '500-1000', name: '$500 - $1000', min: 500, max: 1000 },
  { id: 'over-1000', name: 'Over $1000', min: 1000, max: Infinity }
];