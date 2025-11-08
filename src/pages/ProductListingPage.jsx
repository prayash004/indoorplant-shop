import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Aloe Vera", price: 10, category: "Succulent", thumbnail: "/images/aloe.jpg" },
  { id: 2, name: "Snake Plant", price: 15, category: "Indoor", thumbnail: "images/snake.webp" },
  { id: 3, name: "Fiddle Leaf Fig", price: 25, category: "Indoor", thumbnail: "/images/fig.webp" },
  { id: 4, name: "Cactus", price: 8, category: "Succulent", thumbnail: "/images/cactus.webp" },
  { id: 5, name: "Fern", price: 12, category: "Outdoor", thumbnail: "/images/fern.webp" },
  { id: 6, name: "Monstera", price: 20, category: "Indoor", thumbnail: "/images/monstera.webp"}
];

const ProductListingPage = () => {
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div style={{ padding: "20px" }}>
      {categories.map(cat => (
        <div key={cat} className="product-category">
          <h2>{cat}</h2>
          <div className="products-grid">
            {products.filter(p => p.category === cat).map(p => (
              <ProductCard key={p.id} plant={p} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductListingPage;
