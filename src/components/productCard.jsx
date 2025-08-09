// ProductCard.jsx
// Tarjeta individual de producto con selector de cantidad y botón "Agregar".

import React, { useState } from "react";

export default function ProductCard({ product, onAdd }) {
  const [qty, setQty] = useState(1); // cantidad a agregar (mínimo 1)

  const handleAdd = () => {
    // Validamos que la cantidad sea al menos 1
    const safeQty = Math.max(1, Number(qty) || 1);
    onAdd(product, safeQty);
    setQty(1); // reseteamos a 1 para que sea más cómodo
  };

// ...arriba del return todo igual

return (
  <div className="card">
    <div className="card-body">
      <h3 className="card-title">{product.name}</h3>
      <p className="card-price">${product.price}</p>

      {/* 👇 NUEVO: control de cantidad con + y − */}
      <div className="qty-control">
        <button
          type="button"
          className="btn small"
          onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
        >
          −
        </button>
        <span className="qty-display">{qty}</span>
        <button
          type="button"
          className="btn small"
          onClick={() => setQty(qty + 1)}
        >
          +
        </button>
      </div>

      <button className="btn primary" onClick={handleAdd}>
        Agregar al carrito
      </button>
    </div>
  </div>
)
}

