import React from "react";
import { useNavigate } from "react-router-dom";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="
        bg-white 
        rounded-xl 
        border 
        border-[#E2E8E0] 
        hover:border-[#8CC63F] 
        shadow-md 
        hover:shadow-lg 
        transition-all 
        duration-300 
        overflow-hidden 
        cursor-pointer 
        transform 
        hover:-translate-y-1
      "
    >
      {/* Gambar lebih tinggi */}
      <img
        src={product.image_url || "https://via.placeholder.com/400x300"}
        alt={product.name}
        className="h-56 w-full object-cover object-center"
      />
      
      <div className="p-5">
        <h3 className="font-bold text-[#004734] text-lg leading-tight line-clamp-2">
          {product.name}
        </h3>
        <p className="text-[#8CC63F] font-bold mt-2 text-lg">
         Rp {(product.price ?? 0).toLocaleString("id-ID")}
        </p>
        <p className="text-sm text-gray-500 mt-1 uppercase tracking-wide">
          {product.category_name}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;