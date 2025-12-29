// נור צובח 214459463
// לרה חורי 211565445
const express = require("express");
const router = express.Router();
const data = require("../data");

//Middleware: בדיקת ID כפול (POST)
function checkDuplicateId(req, res, next) {
  const { id } = req.body;

  const exists = data.products.some((p) => p.id === parseInt(id));

  if (exists) {
    return res
      .status(400)
      .json({ message: "Product with this ID already exists" });
  }

  next();
}

// Middleware: בדיקת קיום מוצר לפי ID
//(PUT + DELETE)
function checkProductExists(req, res, next) {
  const { id } = req.params;

  const index = data.products.findIndex((p) => p.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  // שמירת האינדקס להמשך שימוש
  req.productIndex = index;

  next();
}

//Middleware: בדיקת price + stock
//(POST + PUT)

function validateProduct(req, res, next) {
  const { price, stock } = req.body;

  if (price !== undefined && price <= 0) {
    return res.status(400).json({ message: "Price must be greater than 0" });
  }

  if (stock !== undefined && (!Number.isInteger(stock) || stock < 0)) {
    return res
      .status(400)
      .json({ message: "Stock must be a positive integer" });
  }

  next();
}

//GET /api/products
router.get("/", (req, res) => {
  res.json({ products: data.products });
});

//GET /api/products/:id
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const product = data.products.find((p) => p.id === parseInt(id));

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

//POST /api/products
router.post("/", checkDuplicateId, validateProduct, (req, res) => {
  const { id, name, price, stock } = req.body;

  if (!name || price === undefined || stock === undefined) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  data.products.push({
    id: parseInt(id),
    name,
    price,
    stock,
  });

  res.json({
    message: "Product added",
    products: data.products,
  });
});

// PUT /api/products/:id
router.put("/:id", checkProductExists, validateProduct, (req, res) => {
  const { name, price, stock } = req.body;
  const index = req.productIndex;

  data.products[index] = {
    ...data.products[index],
    name,
    price,
    stock,
  };

  res.json({
    message: "Product updated",
    product: data.products[index],
  });
});

// DELETE /api/products/:id
router.delete("/:id", checkProductExists, (req, res) => {
  data.products.splice(req.productIndex, 1);
  res.json({ message: "Product deleted" });
});

module.exports = router;
