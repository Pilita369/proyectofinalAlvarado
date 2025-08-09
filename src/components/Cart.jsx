// Cart.jsx
// Muestra el contenido del carrito, permite cambiar cantidades, eliminar y pasar al checkout.

import React from "react";

export default function Cart({ cart, onChangeQty, onRemoveItem, onClear, onCheckout, total }) {
  return (
    <section>
      <h2 className="section-title">Carrito</h2>

      {cart.length === 0 ? (
        <p className="muted">Todavía no agregaste nada. Sumá productos a la derecha 👈</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="cart-row">
                  <strong>{item.name}</strong>
                  <span className="price">${item.price}</span>
                </div>

                <div className="cart-row">


<label className="label small">
  Cantidad
  <input
    className="input small"
    type="number"
    min="1"
    value={item.qty}
    onChange={(e) => onChangeQty(item.id, Math.max(1, Number(e.target.value) || 1))}
  />
</label>

<span className="subtotal">Subtotal: ${item.price * item.qty}</span>





                 {/* 👇 Fila de subtotal con controles + y − inline */}
<div className="cart-subtotal-row">
  <div className="left">
    <span className="muted small">Subtotal</span>
    <strong>${item.price * item.qty}</strong>
  </div>

  <div className="qty-control inline">
    {/* Botón menos: baja la cantidad, sin dejar bajar de 1 */}
    <button
      type="button"
      className="btn tiny ghost"
      onClick={() => onChangeQty(item.id, Math.max(1, item.qty - 1))}
      aria-label={`Disminuir cantidad de ${item.name}`}
      title="−"
    >
      −
    </button>

    {/* Muestra la cantidad actual */}
    <span className="qty-display">{item.qty}</span>

    {/* Botón más: sube la cantidad */}
    <button
      type="button"
      className="btn tiny ghost"
      onClick={() => onChangeQty(item.id, item.qty + 1)}
      aria-label={`Aumentar cantidad de ${item.name}`}
      title="+"
    >
      +
    </button>
  </div>
</div>





                  <button className="btn danger outline" onClick={() => onRemoveItem(item.id)}>
                    Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart-footer">
            <div className="cart-total">Total: <strong>${total}</strong></div>
            <div className="cart-actions">
              <button className="btn secondary" onClick={onClear}>Vaciar carrito</button>
              <button className="btn success" onClick={onCheckout}>Ir al checkout →</button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
