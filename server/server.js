
const express = require("express");
const cors = require("cors");
const db = require("./database");
const bcrypt = require("bcryptjs");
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

app.post("/users/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill all fields"
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters"
      });
    }

    const existingUser = db.prepare(
      "SELECT id FROM users WHERE email = ?"
    ).get(email);

    if (existingUser) {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = db.prepare(`
      INSERT INTO users (name, email, password, created_at)
      VALUES (?, ?, ?, ?)
    `).run(
      name,
      email,
      hashedPassword,
      new Date().toISOString()
    );

    res.status(201).json({
      message: "Registration successful",
      userId: result.lastInsertRowid
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

app.post("/users/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please fill all fields"
      });
    }

    const user = db.prepare(
      "SELECT * FROM users WHERE email = ?"
    ).get(email);

    if (!user || !user.password) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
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
app.get("/products", (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));

    const offset = (page - 1) * limit;

    const products = db.prepare(
      "SELECT * FROM products ORDER BY id ASC LIMIT ? OFFSET ?"
    ).all(limit, offset);

    res.json(products);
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
