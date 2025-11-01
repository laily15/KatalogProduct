// src/pages/admin/CategoryList.tsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import DashboardLayout from "./DashboardLayout";

interface Category {
  id: number;
  name: string;
}

const CategoryList: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Gagal memuat kategori:", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    setLoading(true);
    try {
      await axios.post(
        "http://localhost:5000/api/admin/categories",
        { name: newCategoryName },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewCategoryName("");
      fetchCategories(); // refresh daftar
    } catch (err) {
      console.error("Gagal menambah kategori:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Yakin hapus kategori ini?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/categories/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCategories();
    } catch (err) {
      console.error("Gagal menghapus kategori:", err);
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-green-800 mb-4">Kelola Kategori</h1>

        {/* Form Tambah Kategori */}
        <form onSubmit={handleAddCategory} className="mb-8 p-4 bg-white rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-3">Tambah Kategori Baru</h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Nama kategori"
              className="flex-1 border rounded px-3 py-2"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800 disabled:opacity-50"
            >
              {loading ? "Menyimpan..." : "Tambah"}
            </button>
          </div>
        </form>

        {/* Daftar Kategori */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-green-800 text-white text-left">
                <th className="p-3">ID</th>
                <th className="p-3">Nama Kategori</th>
                <th className="p-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{cat.id}</td>
                  <td className="p-3">{cat.name}</td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {categories.length === 0 && (
            <div className="p-6 text-center text-gray-500">Belum ada kategori.</div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CategoryList;