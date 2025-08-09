// ProductList.jsx
// Lista las tarjetas de los 3 productos. Reutiliza <ProductCard />

import React from "react";
import ProductCard from "./productCard";

export default function ProductList({ products, onAddToCart }) {
  return (
    <section>
      <h2 className="section-title">Productos</h2>
      <div className="cards">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAddToCart} />
        ))}
      </div>
    </section>
  );
}
