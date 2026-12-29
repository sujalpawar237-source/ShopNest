const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./model/Product");

dotenv.config();

const newProducts = [
  {
    name: "Wireless Earbuds Pro",
    description: "Compact true wireless earbuds with deep bass and 24-hour battery life.",
    price: 2999,
    category: "Electronics",
    stock: 80,
    imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
    rating: 4.4,
    numReviews: 210,
  },
  {
    name: "Retro Film Camera",
    description: "35mm analog camera with manual controls and vintage styling.",
    price: 8499,
    category: "Electronics",
    stock: 15,
    imageUrl: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    numReviews: 45,
  },
  {
    name: "Polarized Sunglasses",
    description: "UV400 protection sunglasses with polarized lenses and metal frame.",
    price: 1499,
    category: "Fashion",
    stock: 90,
    imageUrl: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
    rating: 4.1,
    numReviews: 132,
  },
  {
    name: "Classic White Tee",
    description: "100% cotton oversized fit t-shirt, perfect for everyday wear.",
    price: 699,
    category: "Fashion",
    stock: 200,
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    rating: 4.3,
    numReviews: 340,
  },
  {
    name: "Slim Fit Denim Jeans",
    description: "Stretchable denim jeans with a modern slim taper fit.",
    price: 1899,
    category: "Fashion",
    stock: 110,
    imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    rating: 4.0,
    numReviews: 98,
  },
  {
    name: "Air Runner Sneakers",
    description: "Lightweight breathable sneakers with cushioned sole for daily use.",
    price: 3299,
    category: "Fashion",
    stock: 70,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    numReviews: 176,
  },
  {
    name: "Ergonomic Office Chair",
    description: "Adjustable lumbar support chair with mesh back for long work hours.",
    price: 9499,
    category: "Home",
    stock: 20,
    imageUrl: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    numReviews: 64,
  },
  {
    name: "Minimal Desk Lamp",
    description: "Warm LED desk lamp with touch dimmer and USB charging port.",
    price: 1299,
    category: "Home",
    stock: 150,
    imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    rating: 4.2,
    numReviews: 88,
  },
  {
    name: "Bluetooth Portable Speaker",
    description: "Waterproof speaker with 12-hour playtime and deep bass radiators.",
    price: 2799,
    category: "Electronics",
    stock: 55,
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
    rating: 4.3,
    numReviews: 150,
  },
  {
    name: "Leather Card Wallet",
    description: "Genuine leather bifold wallet with RFID blocking and 6 card slots.",
    price: 1199,
    category: "Fashion",
    stock: 140,
    imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    rating: 4.4,
    numReviews: 77,
  },
];

const addProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    const existingNames = (await Product.find({}, "name")).map((p) => p.name);
    const toInsert = newProducts.filter((p) => !existingNames.includes(p.name));

    if (toInsert.length === 0) {
      console.log("All products already exist. Nothing to add.");
      process.exit(0);
    }

    await Product.insertMany(toInsert);
    console.log(`Added ${toInsert.length} products successfully`);
    process.exit(0);
  } catch (error) {
    console.error("Failed to add products:", error.message);
    process.exit(1);
  }
};

addProducts();
