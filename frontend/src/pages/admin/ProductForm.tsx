import { useState, useEffect } from "react"; // ✅ tambahkan useEffect
import axios from "axios";
import { Product } from "../../types";

// Definisikan tipe untuk kategori
interface Category {
  id: number;
  name: string;
}

interface Props {
  product: Product | null;
  onClose: () => void;
}

const ProductForm = ({ product, onClose }: Props) => {
  // State untuk form
  const getInitialData = (): Product => {
    if (product) return product;
    return {
      name: "",
      description: "",
      price: 0,
      category_id: 1,
      category_name: "", // akan diisi otomatis saat pilih kategori
      image_url: "",
      status: "active",
    };
  };

  const [formData, setFormData] = useState<Product>(getInitialData());
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  const token = localStorage.getItem("token");

  // ✅ Fetch daftar kategori
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/categories");
        setCategories(res.data);
      } catch (err) {
        console.error("Gagal memuat kategori:", err);
        setCategories([]); // fallback kosong
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  // ✅ Handler saat pilih kategori
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const categoryId = parseInt(e.target.value);
    const selectedCategory = categories.find(cat => cat.id === categoryId);
    setFormData({
      ...formData,
      category_id: categoryId,
      category_name: selectedCategory?.name || "",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (product?.id) {
        await axios.put(
          `http://localhost:5000/api/admin/products/${product.id}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post("http://localhost:5000/api/admin/products", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      onClose();
    } catch (err) {
      console.error("Gagal simpan produk:", err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow max-w-lg mx-auto"
    >
      <h2 className="text-xl font-semibold mb-4">
        {product ? "Edit Produk" : "Tambah Produk"}
      </h2>

      <div className="grid gap-4">
        <input
          className="border rounded px-3 py-2 w-full"
          placeholder="Nama produk"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <textarea
          className="border rounded px-3 py-2 w-full"
          placeholder="Deskripsi"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
        <input
          type="number"
          className="border rounded px-3 py-2 w-full"
          placeholder="Harga"
          value={formData.price || ""}
          onChange={(e) =>
            setFormData({ ...formData, price: parseInt(e.target.value) || 0 })
          }
          required
        />
        <input
          className="border rounded px-3 py-2 w-full"
          placeholder="URL Gambar"
          value={formData.image_url}
          onChange={(e) =>
            setFormData({ ...formData, image_url: e.target.value })
          }
        />

        {/* Dropdown Kategori */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Kategori
          </label>
          {loadingCategories ? (
            <div className="text-gray-500">Memuat kategori...</div>
          ) : (
            <select
              value={formData.category_id}
              onChange={handleCategoryChange}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="">Pilih kategori</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      <div className="flex justify-end mt-6 space-x-2">
        <button
          type="button"
          onClick={onClose}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded transition"
        >
          Batal
        </button>
        <button
          type="submit"
          className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded transition"
        >
          Simpan
        </button>
      </div>
    </form>
  );
};

export default ProductForm;