// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import AdminLogin from "./pages/admin/Login";
import AdminProductList from "./pages/admin/ProductList";
import CategoryList from "./pages/admin/CategoryList"; // pastikan file ini ada

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/products" element={<AdminProductList />} />
        <Route path="/admin/categories" element={<CategoryList />} />
      </Routes>
    </Router>
  );
}

export default App; // ✅ WAJIB ADA!