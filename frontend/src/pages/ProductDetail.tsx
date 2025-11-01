// src/pages/ProductDetail.tsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Product } from "../types";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Gagal memuat detail produk:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Navbar */}
        <nav className="bg-green-800 text-white p-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <h1 className="text-xl font-bold">Katalog Produk</h1>
          </div>
        </nav>
        <div className="flex justify-center items-center flex-1">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-white"></div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <nav className="bg-green-800 text-white p-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <h1 className="text-xl font-bold">Katalog Produk</h1>
          </div>
        </nav>
        <div className="p-6 text-center text-gray-600 mt-8">
          Produk tidak ditemukan.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-green-800 text-white p-4 shadow-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold">Katalog Produk</h1>
          <button
            onClick={() => navigate("/")}
            className="text-white hover:text-green-200 font-medium transition"
          >
            ← Beranda
          </button>
        </div>
      </nav>

      {/* Konten Utama */}
      <div className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Gambar Produk */}
          <div className="relative h-64 sm:h-80 md:h-96 bg-gray-100">
            <img
              src={product.image_url || "https://via.placeholder.com/800x400?text=No+Image"}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Detail Produk */}
          <div className="p-6 sm:p-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
              {product.name}
            </h1>

            <p className="text-gray-600 mb-4 leading-relaxed">
              {product.description || "Deskripsi produk belum tersedia."}
            </p>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-bold text-green-700">
                Rp {product.price?.toLocaleString("id-ID") ?? "0"}
              </span>
              {product.status === "active" && (
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                  Tersedia
                </span>
              )}
              {product.status === "inactive" && (
                <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium">
                  Tidak Tersedia
                </span>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Kategori: <span className="font-medium">{product.category_name || "Umum"}</span>
              </p>
              <p className="text-sm text-gray-500 mt-1">
                ID Produk: <span className="font-mono bg-gray-100 px-2 py-1 rounded">{product.id}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;