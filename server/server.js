const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

function getPagination(req) {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);

    return {
        page,
        limit,
        offset: (page - 1) * limit
    };
}

function listData(req, res, table, responseName, searchColumns = [], extraWhere = "", extraParams = []) {
    const { page, limit, offset } = getPagination(req);
    const search = String(req.query.search || "").trim();

    let conditions = [];
    let params = [];

    if (extraWhere) {
        conditions.push(extraWhere);
        params.push(...extraParams);
    }

    if (search && searchColumns.length) {
        conditions.push(
            "(" + searchColumns.map(column => `${column} LIKE ?`).join(" OR ") + ")"
        );

        params.push(...searchColumns.map(() => `%${search}%`));
    }

    const where = conditions.length
        ? `WHERE ${conditions.join(" AND ")}`
        : "";

    const total = db.prepare(
        `SELECT COUNT(*) AS count FROM ${table} ${where}`
    ).get(...params).count;

    const data = db.prepare(`
        SELECT * FROM ${table}
        ${where}
        ORDER BY id DESC
        LIMIT ? OFFSET ?
    `).all(...params, limit, offset);

    res.json({
        success: true,
        [responseName]: data,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    });
}

function getOne(req, res, table, responseName) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            success: false,
            message: "Invalid ID"
        });
    }

    const item = db.prepare(
        `SELECT * FROM ${table} WHERE id = ?`
    ).get(id);

    if (!item) {
        return res.status(404).json({
            success: false,
            message: "Item not found"
        });
    }

    res.json({
        success: true,
        [responseName]: item
    });
}

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "E-commerce API is running"
    });
});

// Products
app.get("/products", (req, res) => {
    const categoryId = req.query.category_id
        ? Number(req.query.category_id)
        : null;

    if (categoryId !== null && (!Number.isInteger(categoryId) || categoryId < 1)) {
        return res.status(400).json({
            success: false,
            message: "Invalid category_id"
        });
    }

    const extraWhere = categoryId ? "category_id = ?" : "";
    const extraParams = categoryId ? [categoryId] : [];

    listData(
        req,
        res,
        "products",
        "products",
        ["name", "description", "sku"],
        extraWhere,
        extraParams
    );
});

app.get("/products/:id", (req, res) =>
    getOne(req, res, "products", "product")
);

// Categories
app.get("/categories", (req, res) =>
    listData(req, res, "categories", "categories", ["name", "description"])
);

app.get("/categories/:id", (req, res) =>
    getOne(req, res, "categories", "category")
);

// Stores
app.get("/stores", (req, res) =>
    listData(req, res, "stores", "stores", ["name", "city", "description"])
);

app.get("/stores/:id", (req, res) =>
    getOne(req, res, "stores", "store")
);

// Learning
app.get("/learning", (req, res) =>
    listData(req, res, "learning", "learning", ["name", "description", "category", "level"])
);

app.get("/learning/:id", (req, res) =>
    getOne(req, res, "learning", "lesson")
);

// Brands
app.get("/brands", (req, res) =>
    listData(req, res, "brands", "brands", ["name", "description"])
);

app.get("/brands/:id", (req, res) =>
    getOne(req, res, "brands", "brand")
);

// Users
app.get("/users", (req, res) =>
    listData(req, res, "users", "users", ["name", "email", "city"])
);

app.get("/users/:id", (req, res) =>
    getOne(req, res, "users", "user")
);

// Orders
app.get("/orders", (req, res) =>
    listData(req, res, "orders", "orders", ["status"])
);

app.get("/orders/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            success: false,
            message: "Invalid ID"
        });
    }

    const order = db.prepare(
        "SELECT * FROM orders WHERE id = ?"
    ).get(id);

    if (!order) {
        return res.status(404).json({
            success: false,
            message: "Order not found"
        });
    }

    const items = db.prepare(`
        SELECT
            order_items.id,
            order_items.amount,
            order_items.price,
            products.id AS product_id,
            products.name,
            products.image
        FROM order_items
        JOIN products ON products.id = order_items.product_id
        WHERE order_items.order_id = ?
    `).all(id);

    res.json({
        success: true,
        order,
        items
    });
});

// Reviews
app.get("/reviews", (req, res) =>
    listData(req, res, "reviews", "reviews", ["comment"])
);

app.get("/reviews/:id", (req, res) =>
    getOne(req, res, "reviews", "review")
);

// Banners
app.get("/banners", (req, res) =>
    listData(req, res, "banners", "banners", ["title", "description"])
);

app.get("/active-banners", (req, res) => {
    const banners = db.prepare(
        "SELECT * FROM banners WHERE active = 1 ORDER BY id DESC"
    ).all();

    res.json({ success: true, banners });
});

// Statistics
app.get("/stats", (req, res) => {
    const tables = [
        "products", "categories", "stores", "learning",
        "brands", "users", "orders", "order_items",
        "reviews", "banners"
    ];

    const stats = {};

    for (const table of tables) {
        stats[table] = db.prepare(
            `SELECT COUNT(*) AS count FROM ${table}`
        ).get().count;
    }

    res.json({ success: true, stats });
});

// 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Error handler
app.use((error, req, res, next) => {
    console.error(error);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});