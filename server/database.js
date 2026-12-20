
const path = require("path");
const Database = require("better-sqlite3");

const db = new Database(
  path.join(__dirname, "database.sqlite")
);

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

function createTable(name, columns) {
  db.exec(`CREATE TABLE IF NOT EXISTS ${name} (${columns})`);
}

createTable("categories", `
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  image TEXT,
  description TEXT
`);

createTable("brands", `
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  image TEXT,
  description TEXT
`);

createTable("stores", `
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  image TEXT,
  city TEXT,
  description TEXT
`);

createTable("products", `
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  price REAL,
  image TEXT,
  stock INTEGER,
  description TEXT,
  category_id INTEGER,
  brand_id INTEGER,
  store_id INTEGER,
  sku TEXT
`);

createTable("learning", `
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  description TEXT,
  level TEXT,
  category TEXT
`);

createTable("users", `
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT UNIQUE,
  phone TEXT,
  city TEXT,
  created_at TEXT
`);
const userColumns = db.prepare(
  "PRAGMA table_info(users)"
).all();

const hasPassword = userColumns.some(
  (column) => column.name === "password"
);

if (!hasPassword) {
  db.exec("ALTER TABLE users ADD COLUMN password TEXT");
}

createTable("orders", `
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  total REAL,
  status TEXT,
  created_at TEXT
`);

createTable("order_items", `
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER,
  product_id INTEGER,
  amount INTEGER,
  price REAL
`);

createTable("reviews", `
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  product_id INTEGER,
  rating INTEGER,
  comment TEXT,
  created_at TEXT
`);

createTable("banners", `
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  description TEXT,
  image TEXT,
  link TEXT,
  active INTEGER
`);

const learningCount = db.prepare(
  "SELECT COUNT(*) AS count FROM learning"
).get();

if (learningCount.count === 0) {
  const insertLearning = db.prepare(`
    INSERT INTO learning (name, description, level, category)
    VALUES (?, ?, ?, ?)
  `);

  insertLearning.run(
    "React Basics",
    "Introduction to React and its fundamentals.",
    "Beginner",
    "Programming"
  );

  insertLearning.run(
    "JavaScript Basics",
    "Learn the fundamentals of JavaScript.",
    "Beginner",
    "Programming"
  );

  insertLearning.run(
    "TanStack Query",
    "Learn how to manage server state in React.",
    "Intermediate",
    "React"
  );
}

module.exports = db;
