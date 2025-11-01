import express from "express";
import pool from "../db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();
const SECRET = process.env.JWT_SECRET || "dev_secret_key"; // default supaya gak error di lokal

// -----------------------------
// Admin Login
// -----------------------------
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const result = await pool.query("SELECT * FROM admin WHERE username = $1", [username]);
    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: "3h" });
    res.json({ token, message: "Login success" });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// -----------------------------
// Middleware: Token Verification
// -----------------------------
const verifyToken = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) {
    return res.status(403).json({ error: "No token provided" });
  }

  const token = header.split(" ")[1];
  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: "Invalid token" });
    }
    req.adminId = decoded.id;
    next();
  });
};

// -----------------------------
// CRUD Products (Protected Routes)
// -----------------------------

// CREATE Product
router.post("/products", verifyToken, async (req, res) => {
  const { name, description, category_id, price, image_url, status } = req.body;

  try {
    await pool.query(
      `INSERT INTO products (name, description, category_id, price, image_url, status)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [name, description, category_id, price, image_url, status || "active"]
    );
    res.json({ success: true, message: "Product added" });
  } catch (err) {
    console.error("Insert error:", err);
    res.status(500).json({ error: "Failed to add product" });
  }
});

// UPDATE Product
router.put("/products/:id", verifyToken, async (req, res) => {
  const { id } = req.params;
  const { name, description, category_id, price, image_url, status } = req.body;

  try {
    await pool.query(
      `UPDATE products SET
         name=$1, description=$2, category_id=$3, price=$4, image_url=$5, status=$6
       WHERE id=$7`,
      [name, description, category_id, price, image_url, status, id]
    );
    res.json({ success: true, message: "Product updated" });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ error: "Failed to update product" });
  }
});

// DELETE Product
router.delete("/products/:id", verifyToken, async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM products WHERE id=$1", [id]);
    res.json({ success: true, message: "Product deleted" });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ error: "Failed to delete product" });
  }
});

// -----------------------------
// EXPORT
// -----------------------------
export default router;
