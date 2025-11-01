// src/pages/admin/DashboardLayout.tsx
import { Link, useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import axios from "axios"; // ✅ pastikan ini ada

interface Category {
  id: number;
  name: string;
}

// ✅ Tambahkan onCategoryFilter di sini
interface DashboardLayoutProps {
  children: React.ReactNode;
  onCategoryFilter?: (categoryId: number | null) => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, onCategoryFilter }) => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/categories");
        setCategories(res.data);
      } catch (err) {
        console.error("Gagal memuat kategori:", err);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-green-800 text-white p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
        <nav className="flex flex-col space-y-3">
          <Link
            to="/admin/products"
            className="hover:bg-green-700 px-3 py-2 rounded"
          >
            Produk
          </Link>
          <Link
            to="/admin/categories"
            className="hover:bg-green-700 px-3 py-2 rounded"
          >
            Kategori
          </Link>

          {/* Filter Kategori - hanya muncul jika onCategoryFilter disediakan */}
          {onCategoryFilter && (
            <div className="mt-4 pt-4 border-t border-green-700">
              <label className="block text-sm font-medium mb-2 text-green-200">Filter Kategori</label>
              <select
                onChange={(e) => {
                  const val = e.target.value;
                  onCategoryFilter(val === "0" ? null : parseInt(val));
                }}
                className="w-full bg-green-700 text-white rounded px-2 py-1 text-sm"
                defaultValue="0"
              >
                <option value="0">Semua Kategori</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </nav>
        <button
          onClick={handleLogout}
          className="mt-auto bg-red-600 hover:bg-red-700 px-3 py-2 rounded"
        >
          Logout
        </button>
      </aside>

      <main className="flex-1 bg-gray-50 p-8">{children}</main>
    </div>
  );
};

export default DashboardLayout;