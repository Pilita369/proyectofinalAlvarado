// App.jsx
// Este componente maneja el "cerebro" del carrito: productos, carrito y navegación a checkout.

import React, { useState, useMemo } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import CheckoutForm from "./components/CheckoutForm";

// 🛍️ Lista de productos (A, B, C) – podés cambiar precios/nombres acá
const PRODUCTS = [
  { id: "A", name: "Producto A", price: 1000 },
  { id: "B", name: "Producto B", price: 1500 },
  { id: "C", name: "Producto C", price: 2000 },
];

export default function App() {
  // 🧠 Estado del carrito: array de { id, name, price, qty }
  const [cart, setCart] = useState([]);

  // 👇 Esto controla si estamos viendo la tienda o el checkout (formulario)
  const [view, setView] = useState("shop"); // "shop" | "checkout"

  // 🧮 Total del carrito (se recalcula cuando cambia el carrito)
  const total = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.qty, 0),
    [cart]
  );

  // ➕ Agregar al carrito con cantidad
  const handleAddToCart = (product, qty) => {
    // Si ya existe, sumamos cantidad; sino, lo agregamos
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + qty } : p
        );
      }
      return [...prev, { ...product, qty }];
    });
  };

  // ♻️ Cambiar cantidad dentro del carrito
  const handleChangeQty = (id, newQty) => {
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: newQty } : p))
        .filter((p) => p.qty > 0) // 🔧 Mejora: si baja a 0, lo sacamos automáticamente
    );
  };

  // 🗑️ Eliminar un ítem del carrito
  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  // 🧼 Vaciar carrito (opcional)
  const handleClearCart = () => setCart([]);

  // 👉 Pasar al checkout
  const goToCheckout = () => setView("checkout");

  // 👈 Volver a la tienda
  const backToShop = () => setView("shop");

  // ✅ Al enviar el pago (simulado), vaciamos el carrito y volvemos
  const handlePaymentSuccess = (data) => {
    // data trae info del form; en un proyecto real, acá iría el request al backend
    alert(`¡Pago aprobado!\nNombre: ${data.name}\nCuotas: ${data.installments}x\nTotal: $${total}`);
    handleClearCart();
    setView("shop");
  };

  return (
    <div className="container">
      <header className="header">
        <h1>🛒 Carrito Simple (A, B, C)</h1>
        <div className="header-actions">
          <span className="badge">Items: {cart.reduce((a, b) => a + b.qty, 0)}</span>
          <span className="badge">Total: ${total}</span>
          {view === "checkout" ? (
            <button className="btn secondary" onClick={backToShop}>
              ← Volver a la tienda
            </button>
          ) : null}
        </div>
      </header>

      {view === "shop" ? (
        <div className="grid">
          <ProductList products={PRODUCTS} onAddToCart={handleAddToCart} />
          <Cart
            cart={cart}
            onChangeQty={handleChangeQty}
            onRemoveItem={handleRemoveItem}
            onClear={handleClearCart}
            onCheckout={goToCheckout}
            total={total}
          />
        </div>
      ) : (
        <CheckoutForm total={total} onBack={backToShop} onSuccess={handlePaymentSuccess} />
      )}

     <footer className="footer">
  <small>© {new Date().getFullYear()} Digitanea — Todos los derechos reservados</small>
</footer>

    </div>
  );
}
