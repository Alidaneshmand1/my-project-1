const db = require("./database");

const makeImage = (title, color = "#e8edf5") => {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600">
        <rect width="100%" height="100%" fill="${color}"/>
        <circle cx="300" cy="230" r="100" fill="#ffffff" opacity="0.7"/>
        <text x="300" y="390" font-size="34" text-anchor="middle"
            font-family="Arial" fill="#263247">${title}</text>
    </svg>`;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const insertMany = (table, columns, rows) => {
    const placeholders = columns.map(() => "?").join(", ");

    const statement = db.prepare(`
        INSERT INTO ${table} (${columns.join(", ")})
        VALUES (${placeholders})
    `);

    for (const row of rows) {
        statement.run(...row);
    }
};

const randomItem = (array) =>
    array[Math.floor(Math.random() * array.length)];

const randomInt = (min, max) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

const cities = [
    "Tehran",
    "Shiraz",
    "Isfahan",
    "Mashhad",
    "Tabriz",
    "Karaj"
];

const categories = [
    ["Mobile Phones", "Smartphones and accessories", "#dbeafe"],
    ["Laptops", "Laptops and computer devices", "#ede9fe"],
    ["Headphones", "Audio devices and headphones", "#fce7f3"],
    ["Watches", "Smart and classic watches", "#fef3c7"],
    ["Clothing", "Everyday clothing and fashion", "#dcfce7"],
    ["Shoes", "Sports and casual shoes", "#ffedd5"],
    ["Gaming", "Gaming devices and accessories", "#e0e7ff"],
    ["Accessories", "Useful everyday accessories", "#f1f5f9"]
];

const products = [
    // Mobile Phones
    ["iPhone 13", 35000000, 1, 1, "Apple smartphone", 12],
    ["Samsung Galaxy A55", 22000000, 1, 2, "Samsung smartphone", 18],
    ["Xiaomi Redmi Note 13", 14000000, 1, 3, "Xiaomi smartphone", 20],

    // Laptops
    ["MacBook Air M2", 65000000, 2, 4, "Apple laptop", 5],
    ["ASUS VivoBook 15", 42000000, 2, 5, "ASUS laptop", 8],
    ["Lenovo IdeaPad 3", 32000000, 2, 6, "Lenovo laptop", 10],

    // Headphones
    ["Sony WH-CH520", 3500000, 3, 7, "Wireless headphones", 25],
    ["JBL Tune 510BT", 2800000, 3, 8, "Bluetooth headphones", 20],
    ["Anker Soundcore Q20i", 4500000, 3, 7, "Noise cancelling headphones", 15],

    // Watches
    ["Apple Watch SE", 18000000, 4, 1, "Smart watch", 8],
    ["Samsung Galaxy Watch 6", 15000000, 4, 2, "Samsung smart watch", 10],
    ["Casio Classic", 2500000, 4, 8, "Classic wrist watch", 20],

    // Clothing
    ["Basic T-Shirt", 850000, 5, 3, "Casual cotton T-shirt", 40],
    ["Denim Jacket", 2500000, 5, 4, "Classic denim jacket", 15],
    ["Cotton Hoodie", 1800000, 5, 5, "Comfortable cotton hoodie", 25],

    // Shoes
    ["Nike Air Max", 6500000, 6, 6, "Running shoes", 12],
    ["Adidas Run 70s", 5200000, 6, 7, "Sports shoes", 14],
    ["Classic Sneakers", 2200000, 6, 8, "Everyday sneakers", 20],

    // Gaming
    ["PlayStation 5 Controller", 4500000, 7, 1, "Wireless gaming controller", 15],
    ["Gaming Headset", 3200000, 7, 2, "Gaming audio headset", 18],
    ["Mechanical Keyboard", 5500000, 7, 3, "Mechanical gaming keyboard", 10],

    // Accessories
    ["Wireless Mouse", 1200000, 8, 4, "Wireless computer mouse", 30],
    ["Power Bank 20000", 2500000, 8, 5, "Portable power bank", 20],
    ["USB-C Hub", 1800000, 8, 6, "Multiport USB-C adapter", 15]
];

// پاک کردن اطلاعات قبلی
db.pragma("foreign_keys = OFF");

db.transaction(() => {
    const tables = [
        "order_items",
        "reviews",
        "orders",
        "products",
        "users",
        "categories",
        "brands",
        "stores",
        "learning",
        "banners"
    ];

    for (const table of tables) {
        db.prepare(`DELETE FROM ${table}`).run();
    }

    for (const table of tables) {
        db.prepare(
            `DELETE FROM sqlite_sequence WHERE name = ?`
        ).run(table);
    }
})();

// Categories
const categoryRows = categories.map((item, index) => [
    item[0],
    makeImage(item[0], item[2]),
    item[1]
]);

insertMany(
    "categories",
    ["name", "image", "description"],
    categoryRows
);

// Brands
const brandNames = [
    "Apple", "Samsung", "Xiaomi", "ASUS",
    "Lenovo", "Sony", "JBL", "Nike"
];

const brandRows = brandNames.map((name) => [
    name,
    makeImage(name, "#e2e8f0"),
    `${name} official brand`
]);

insertMany(
    "brands",
    ["name", "image", "description"],
    brandRows
);

// Stores: 3 فروشگاه در هر شهر
const storeRows = cities.flatMap((city, index) => {
    return [1, 2, 3].map((number) => [
        `${city} Store ${number}`,
        makeImage(`${city} Store`, "#dbeafe"),
        city,
        `Shopping store located in ${city}`
    ]);
});

insertMany(
    "stores",
    ["name", "image", "city", "description"],
    storeRows
);

// Products: دقیقاً 3 محصول برای هر دسته
const productRows = products.map((item, index) => [
    item[0],
    item[1],
    makeImage(item[0], "#f1f5f9"),
    item[5],
    item[4],
    item[2],
    item[3],
    (index % 18) + 1,
    `SKU-${1001 + index}`
]);

insertMany(
    "products",
    [
        "name", "price", "image", "stock",
        "description", "category_id", "brand_id",
        "store_id", "sku"
    ],
    productRows
);

// Learning
const learningRows = [
    ["HTML Basics", "Learn HTML fundamentals", "Beginner", "Frontend"],
    ["CSS Basics", "Learn CSS styling", "Beginner", "Frontend"],
    ["JavaScript", "Learn JavaScript programming", "Beginner", "Programming"],
    ["React Basics", "Build interfaces with React", "Intermediate", "Frontend"],
    ["Node.js", "Learn server-side JavaScript", "Intermediate", "Backend"],
    ["Express.js", "Build APIs with Express", "Intermediate", "Backend"],
    ["SQLite", "Learn database fundamentals", "Beginner", "Database"],
    ["SQL Queries", "Practice SQL queries", "Intermediate", "Database"],
    ["UI Design", "Learn user interface design", "Beginner", "Design"],
    ["Responsive Design", "Build responsive websites", "Intermediate", "Design"],
    ["Git Basics", "Learn version control", "Beginner", "Programming"],
    ["REST API", "Understand REST APIs", "Advanced", "Backend"]
];

insertMany(
    "learning",
    ["name", "description", "level", "category"],
    learningRows
);

// Users
const userRows = Array.from({ length: 30 }, (_, index) => [
    `User ${index + 1}`,
    `user${index + 1}@example.com`,
    `0912000${String(index + 1).padStart(4, "0")}`,
    randomItem(cities),
    new Date(2026, 0, 1 + index).toISOString()
]);

insertMany(
    "users",
    ["name", "email", "phone", "city", "created_at"],
    userRows
);

// Orders and Order Items
const orderStatuses = [
    "pending",
    "processing",
    "shipped",
    "delivered"
];

const orderInsert = db.prepare(`
    INSERT INTO orders (user_id, total, status, created_at)
    VALUES (?, 0, ?, ?)
`);

const itemInsert = db.prepare(`
    INSERT INTO order_items (order_id, product_id, amount, price)
    VALUES (?, ?, ?, ?)
`);

const updateOrder = db.prepare(`
    UPDATE orders SET total = ? WHERE id = ?
`);

const createOrders = db.transaction(() => {
    for (let i = 0; i < 40; i++) {
        const userId = randomInt(1, 30);

        const result = orderInsert.run(
            userId,
            randomItem(orderStatuses),
            new Date(2026, 0, i + 1).toISOString()
        );

        const orderId = Number(result.lastInsertRowid);
        const itemCount = randomInt(1, 3);
        const selectedProducts = [];

        while (selectedProducts.length < itemCount) {
            const productId = randomInt(1, 24);

            if (!selectedProducts.includes(productId)) {
                selectedProducts.push(productId);
            }
        }

        let total = 0;

        for (const productId of selectedProducts) {
            const product = products[productId - 1];
            const amount = randomInt(1, 2);
            const price = product[1];

            itemInsert.run(orderId, productId, amount, price);
            total += price * amount;
        }

        updateOrder.run(total, orderId);
    }
});

createOrders();

// Reviews
const comments = [
    "Excellent product",
    "Very good quality",
    "Good value for money",
    "I am satisfied with this purchase",
    "Fast delivery and good packaging",
    "Works as expected"
];

const reviewRows = Array.from({ length: 72 }, () => [
    randomInt(1, 30),
    randomInt(1, 24),
    randomInt(3, 5),
    randomItem(comments),
    new Date(2026, 1, randomInt(1, 28)).toISOString()
]);

insertMany(
    "reviews",
    ["user_id", "product_id", "rating", "comment", "created_at"],
    reviewRows
);

// Banners
const bannerRows = [
    ["Summer Collection", "Discover our latest products", makeImage("Summer Sale", "#dbeafe"), "/Car", 1],
    ["Technology Offers", "Special prices on technology products", makeImage("Tech Offers", "#ede9fe"), "/Car", 1],
    ["Sports Collection", "Explore sports products", makeImage("Sports", "#dcfce7"), "/Car", 1],
    ["New Accessories", "Find your everyday accessories", makeImage("Accessories", "#fef3c7"), "/Car", 1]
];

insertMany(
    "banners",
    ["title", "description", "image", "link", "active"],
    bannerRows
);

console.log("DATABASE SEEDED SUCCESSFULLY");

for (const table of [
    "categories", "products", "stores", "brands",
    "learning", "users", "orders", "order_items",
    "reviews", "banners"
]) {
    const count = db.prepare(
        `SELECT COUNT(*) AS count FROM ${table}`
    ).get().count;

    console.log(`${table}: ${count}`);
}

db.close();