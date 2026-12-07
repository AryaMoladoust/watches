/*
  ساخت کالکشن‌ها، اعتبارسنج‌ها ($jsonSchema) و ایندکس‌ها
  اجرا:  mongosh "$MONGODB_URI" --file db/init.mongosh.js
  چند بار اجرا کردنش بی‌خطر است (idempotent).
*/
const d = db.getSiblingDB(process.env.MONGODB_DB || "aurum");
const money = { bsonType: ["int", "long"], minimum: 0 };
const str = { bsonType: "string" };

function ensure(name, schema) {
  const validator = { $jsonSchema: schema };
  if (d.getCollectionNames().includes(name)) d.runCommand({ collMod: name, validator, validationLevel: "strict" });
  else d.createCollection(name, { validator, validationLevel: "strict" });
}

ensure("products", {
  bsonType: "object",
  required: ["slug", "name", "price", "status", "strapKeys", "createdAt"],
  properties: {
    slug: { bsonType: "string", pattern: "^[a-z0-9-]+$" },
    category: { enum: ["men", "women", "unisex"] },
    name: str, tag: str, desc: str, badge: str,
    price: money,
    dial: str,
    metal: { bsonType: "array", minItems: 3, maxItems: 3, items: str },
    strapKeys: { bsonType: "array", items: str },
    images: { bsonType: "array", items: { bsonType: "object", required: ["url"], properties: { url: str, alt: str, kind: { enum: ["hero", "gallery"] } } } },
    specs: { bsonType: "array", items: { bsonType: "object", required: ["label", "value"], properties: { label: str, value: str } } },
    rating: { bsonType: "object", properties: { avg: { bsonType: ["double", "int"] }, count: { bsonType: ["int", "long"] } } },
    soldCount: { bsonType: ["int", "long"], minimum: 0 },
    stock: { bsonType: ["int", "long"], minimum: 0 },
    status: { enum: ["draft", "active", "archived"] },
    createdAt: { bsonType: "date" }, updatedAt: { bsonType: "date" },
  },
});

ensure("straps", {
  bsonType: "object",
  required: ["key", "name", "kind", "priceDelta", "status"],
  properties: {
    key: { bsonType: "string", pattern: "^[a-z0-9-]+$" },
    name: str, kind: { enum: ["leather", "metal", "fabric"] },
    color: str, accent: str, swatch: str,
    priceDelta: { bsonType: ["int", "long"] },
    status: { enum: ["active", "archived"] },
  },
});

ensure("orders", {
  bsonType: "object",
  required: ["orderNumber", "customer", "address", "items", "shipping", "payment", "totals", "status", "createdAt"],
  properties: {
    orderNumber: { bsonType: "string", pattern: "^AU-[0-9]{6,}$" },
    userId: { bsonType: ["objectId", "null"] },
    customer: { bsonType: "object", required: ["name", "phone"], properties: { name: str, phone: { bsonType: "string", pattern: "^09[0-9]{9}$" } } },
    address: { bsonType: "object", required: ["province", "city", "postalCode", "line"], properties: { province: str, city: str, postalCode: { bsonType: "string", pattern: "^[0-9]{10}$" }, line: str, note: str } },
    items: {
      bsonType: "array", minItems: 1,
      items: { bsonType: "object", required: ["productId", "slug", "name", "strapKey", "unitPrice", "qty", "lineTotal"],
        properties: { productId: { bsonType: "objectId" }, slug: str, name: str, strapKey: str, strapName: str, unitPrice: money, qty: { bsonType: "int", minimum: 1, maximum: 5 }, lineTotal: money } },
    },
    shipping: { bsonType: "object", required: ["method", "price"], properties: { method: str, name: str, price: money } },
    payment: { bsonType: "object", required: ["method", "status"], properties: { method: str, status: { enum: ["pending", "paid", "failed", "refunded"] }, refId: str, paidAt: { bsonType: "date" } } },
    totals: { bsonType: "object", required: ["subtotal", "shipping", "total"], properties: { subtotal: money, shipping: money, total: money } },
    status: { enum: ["pending", "paid", "processing", "shipped", "delivered", "cancelled"] },
    createdAt: { bsonType: "date" }, updatedAt: { bsonType: "date" },
  },
});

ensure("reviews", {
  bsonType: "object",
  required: ["productId", "name", "rating", "body", "status", "createdAt"],
  properties: {
    productId: { bsonType: "objectId" }, orderId: { bsonType: ["objectId", "null"] },
    name: str, rating: { bsonType: "int", minimum: 1, maximum: 5 }, body: str,
    status: { enum: ["pending", "published", "rejected"] }, createdAt: { bsonType: "date" },
  },
});

ensure("media", {
  bsonType: "object",
  required: ["key", "status"],
  properties: {
    key: { bsonType: "string", pattern: "^[a-z0-9.-]+$" },   // مثل product.noir.gallery.1
    url: str, alt: str, ratio: str,
    status: { enum: ["empty", "filled"] },
    updatedAt: { bsonType: "date" }, updatedBy: str,
  },
});

d.createCollection("counters", {}); // ignore if exists
// ایندکس‌ها
d.products.createIndex({ slug: 1 }, { unique: true });
d.products.createIndex({ status: 1, soldCount: -1 });
d.products.createIndex({ category: 1, status: 1 });
d.straps.createIndex({ key: 1 }, { unique: true });
d.orders.createIndex({ orderNumber: 1 }, { unique: true });
d.orders.createIndex({ "customer.phone": 1, createdAt: -1 });
d.orders.createIndex({ status: 1, createdAt: -1 });
d.reviews.createIndex({ productId: 1, status: 1, createdAt: -1 });
d.media.createIndex({ key: 1 }, { unique: true });
print("AURUM database initialised: " + d.getName());
