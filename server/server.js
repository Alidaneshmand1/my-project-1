
const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ==============================
// HOME
// ==============================

app.get("/", (req, res) => {
  res.json({
    message: "E-commerce API is running"
  });
});

// ==============================
// CATEGORIES
// ==============================

app.get("/categories", (req, res) => {
  try {
    const categories = db.prepare(
      "SELECT * FROM categories"
    ).all();

    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/categories/:id", (req, res) => {
  try {
    const category = db.prepare(
      "SELECT * FROM categories WHERE id = ?"
    ).get(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Category not found"
      });
    }

    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==============================
// BRANDS
// ==============================

app.get("/brands", (req, res) => {
  try {
    const brands = db.prepare(
      "SELECT * FROM brands"
    ).all();

    res.json(brands);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/brands/:id", (req, res) => {
  try {
    const brand = db.prepare(
      "SELECT * FROM brands WHERE id = ?"
    ).get(req.params.id);

    if (!brand) {
      return res.status(404).json({
        message: "Brand not found"
      });
    }

    res.json(brand);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==============================
// STORES
// ==============================

app.get("/stores", (req, res) => {
  try {
    const stores = db.prepare(
      "SELECT * FROM stores"
    ).all();

    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/stores/:id", (req, res) => {
  try {
    const store = db.prepare(
      "SELECT * FROM stores WHERE id = ?"
    ).get(req.params.id);

    if (!store) {
      return res.status(404).json({
        message: "Store not found"
      });
    }

    res.json(store);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==============================
// PRODUCTS
// ==============================

app.get("/products", (req, res) => {
  try {
    const products = db.prepare(
      "SELECT * FROM products"
    ).all();

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/products/:id", (req, res) => {
  try {
    const product = db.prepare(
      "SELECT * FROM products WHERE id = ?"
    ).get(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==============================
// LEARNING
// ==============================

app.get("/learning", (req, res) => {
  try {
    const learning = db.prepare(
      "SELECT * FROM learning"
    ).all();

    res.json(learning);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/learning/:id", (req, res) => {
  try {
    const article = db.prepare(
      "SELECT * FROM learning WHERE id = ?"
    ).get(req.params.id);

    if (!article) {
      return res.status(404).json({
        message: "Article not found!"
      });
    }

    res.json(article);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==============================
// USERS
// ==============================

app.get("/users", (req, res) => {
  try {
    const users = db.prepare(
      "SELECT * FROM users"
    ).all();

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==============================
// ORDERS
// ==============================

app.get("/orders", (req, res) => {
  try {
    const orders = db.prepare(
      "SELECT * FROM orders"
    ).all();

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==============================
// REVIEWS
// ==============================

app.get("/reviews", (req, res) => {
  try {
    const reviews = db.prepare(
      "SELECT * FROM reviews"
    ).all();

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==============================
// BANNERS
// ==============================

app.get("/banners", (req, res) => {
  try {
    const banners = db.prepare(
      "SELECT * FROM banners"
    ).all();

    res.json(banners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==============================
// SERVER
// ==============================

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
