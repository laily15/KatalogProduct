import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { Product } from "../types";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data);
        setFiltered(res.data);

        const categoriesFromData: string[] = res.data
          .map((p: Product) => p.category_name as string)
          .filter((c: string) => Boolean(c));

        const uniqueCategories: string[] = [
          "All",
          ...Array.from(new Set(categoriesFromData)),
        ];

        setCategories(uniqueCategories);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = products;

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category_name === selectedCategory);
    }

    if (search.trim()) {
      const lower = search.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(lower));
    }

    setFiltered(result);
  }, [search, selectedCategory, products]);

  return (
    <div className="min-h-screen bg-[#F5F1E9] text-[#1C1C1C] flex flex-col">
      {/* Navbar */}
      <header className="bg-[#004734] text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide">
            <Link to="/">GraphicPack</Link>
          </h1>

          <nav className="flex items-center space-x-6">
            <Link
              to="/"
              className="hover:text-[#8CC63F] transition font-medium"
            >
              Home
            </Link>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="text-[#1C1C1C] bg-white rounded-lg px-3 py-1 focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <Link
              to="/admin"
              className="bg-[#8CC63F] text-[#004734] font-semibold px-4 py-2 rounded-lg shadow hover:bg-[#6AAE2E] transition"
            >
              Admin Login
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative text-white overflow-hidden h-[600px]">
      {/* Background Image */}
        <img
          src="https://sekolahdesain.com/wp-content/uploads/2018/10/Banner-Menu-Packaging-nv.jpg"
          alt="Hero Background"
          className="absolute top-0 left-0 w-full h-full object-cover object-center"
        />

        {/* Overlay Segitiga Miring (Kiri Atas → Kanan Atas → Kanan Bawah) */}
        <div className="absolute top-0 left-0 w-full h-full bg-[#004734] opacity-50 clip-path-diagonal"></div>

        {/* Content Teks - Ditempatkan di tengah, di area transparan */}
        <div className="max-w-7xl mx-auto px-6 py-12 relative z-10 flex items-center h-full">
          <div className="w-full max-w-2xl text-left pl-8">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4">
              <span className="text-[#8CC63F]">A World of Difference.</span> <br />
              <span className="text-white">Made Possible.</span>
            </h1>

            <div className="w-12 h-1 bg-white my-6"></div>

            <p className="text-lg mb-8 opacity-90">
              Our next generation packaging solutions create memorable moments now and make lasting impact on people, products, and world-class brands.
            </p>

            {/* Button */}
            <button className="border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-[#004734] transition">
              Custom Your Dream Packaging
            </button>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-10 text-[#004734] text-center uppercase tracking-wide">
          Produk Kami
        </h3>

        {loading ? (
          <p className="text-center text-gray-500">Memuat produk...</p>
        ) : filtered.length === 0 ? (
          <p className="text-center text-gray-500">
            Tidak ada produk ditemukan.
          </p>
        ) : (
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#004734] text-white py-6 text-center mt-auto">
        <p className="text-sm opacity-90">
          © {new Date().getFullYear()} Katalog Produk Packaging | Made by Laily
        </p>
      </footer>
    </div>
  );
};

export default Home;
export {};
