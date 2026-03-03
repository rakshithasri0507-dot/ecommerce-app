const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory data
let products = [
  { id: 1, name: "Laptop", price: 1000, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Headphones", price: 150, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Smartphone", price: 800, image: "https://via.placeholder.com/150" },
];

// GET all products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// GET product by ID
app.get("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) res.json(product);
  else res.status(404).json({ message: "Product not found" });
});

// POST create product
app.post("/api/products", (req, res) => {
  const { name, price, image } = req.body;
  const newProduct = { id: products.length + 1, name, price, image };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT update product
app.put("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    const { name, price, image } = req.body;
    product.name = name || product.name;
    product.price = price || product.price;
    product.image = image || product.image;
    res.json(product);
  } else res.status(404).json({ message: "Product not found" });
});

// DELETE product
app.delete("/api/products/:id", (req, res) => {
  products = products.filter(p => p.id !== parseInt(req.params.id));
  res.json({ message: "Product deleted" });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));