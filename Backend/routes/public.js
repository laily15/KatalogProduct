import express from "express";
import pool from "../db.js";

const router = express.Router();

// ✅ GET all products (with category)
router.get("/products", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT p.*, c.name AS category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.status = 'active'
      ORDER BY p.created_at DESC;
    `);
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// ✅ GET single product (with images)
router.get("/products/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const productResult = await pool.query(
      `SELECT p.*, c.name AS category_name
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = $1`,
      [id]
    );

    if (productResult.rows.length === 0) {
      return res.status(404).json({ error: "Product not found" });
    }

    const imagesResult = await pool.query(
      `SELECT * FROM product_images WHERE product_id = $1`,
      [id]
    );

    res.json({
      ...productResult.rows[0],
      images: imagesResult.rows,
    });
  } catch (err) {
    console.error("Error fetching product:", err);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

// ✅ GET all categories
router.get("/categories", async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM categories ORDER BY name ASC`);
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching categories:", err);
    res.status(500).json({ error: "Failed to fetch categories" });
  }
});

// ✅ POST new inquiry
router.post("/inquiries", async (req, res) => {
  const { product_id, name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill all required fields" });
  }

  try {
    await pool.query(
      `INSERT INTO inquiries (product_id, name, email, message)
       VALUES ($1, $2, $3, $4)`,
      [product_id || null, name, email, message]
    );
    res.json({ success: true });
  } catch (err) {
    console.error("Error saving inquiry:", err);
    res.status(500).json({ error: "Failed to save inquiry" });
  }
});

export default router;
