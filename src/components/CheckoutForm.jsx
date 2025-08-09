// CheckoutForm.jsx
// Formulario de pago muy simple (simulado). Incluye método (crédito/débito), datos básicos y cuotas (1-3).

import React, { useState } from "react";

export default function CheckoutForm({ total, onBack, onSuccess }) {
  // 📝 Estado del formulario (controlado)
  const [form, setForm] = useState({
    name: "",
    cardNumber: "",
    exp: "",
    cvv: "",
    method: "credito", // "credito" | "debito"
    installments: 1,   // 1, 2 o 3
  });

  // Calculamos el valor por cuota (si elige 2 o 3)
  const perInstallment = Math.ceil(total / Number(form.installments || 1));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🛡️ Validaciones súper básicas (para ejemplo)
    if (!form.name || !form.cardNumber || !form.exp || !form.cvv) {
      alert("Por favor, completá todos los campos.");
      return;
    }
    if (String(form.cardNumber).replace(/\s/g, "").length < 12) {
      alert("Número de tarjeta parece demasiado corto.");
      return;
    }

    // 🔐 En un proyecto real: enviar a backend + pasarela de pago
    onSuccess({
      ...form,
      total,
    });
  };

  return (
    <section className="checkout">
      <h2 className="section-title">Checkout</h2>
      <p className="muted">Completá tus datos de pago para finalizar la compra.</p>

      <form className="form" onSubmit={handleSubmit}>
        <label className="label">
          Nombre y apellido (titular)
          <input
            className="input"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ej: Juan Pérez"
            required
          />
        </label>

        <label className="label">
          Número de tarjeta
          <input
            className="input"
            name="cardNumber"
            value={form.cardNumber}
            onChange={handleChange}
            placeholder="XXXX XXXX XXXX XXXX"
            inputMode="numeric"
            required
          />
        </label>

        <div className="grid-2">
          <label className="label">
            Vencimiento (MM/AA)
            <input
              className="input"
              name="exp"
              value={form.exp}
              onChange={handleChange}
              placeholder="MM/AA"
              required
            />
          </label>

          <label className="label">
            CVV
            <input
              className="input"
              name="cvv"
              value={form.cvv}
              onChange={handleChange}
              placeholder="***"
              inputMode="numeric"
              required
            />
          </label>
        </div>

        <div className="grid-2">
          <label className="label">
            Método
            <select className="input" name="method" value={form.method} onChange={handleChange}>
              <option value="credito">Crédito</option>
              <option value="debito">Débito</option>
            </select>
          </label>

          <label className="label">
            Cuotas (máx 3)
            <select
              className="input"
              name="installments"
              value={form.installments}
              onChange={handleChange}
            >
              <option value={1}>1 cuota</option>
              <option value={2}>2 cuotas</option>
              <option value={3}>3 cuotas</option>
            </select>
          </label>
        </div>

        <div className="summary">
          <div>Total a pagar: <strong>${total}</strong></div>
          <div>En {form.installments} cuota(s) de <strong>${perInstallment}</strong></div>
          {/* 🔧 Mejora: Podrías mostrar impuestos o envío acá */}
        </div>

        <div className="form-actions">
          <button type="button" className="btn secondary" onClick={onBack}>
            ← Volver
          </button>
          <button type="submit" className="btn success">
            Pagar ahora
          </button>
        </div>
      </form>
    </section>
  );
}
