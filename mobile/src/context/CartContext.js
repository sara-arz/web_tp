import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { getUserData, saveCart } from "../services/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const loaded = useRef(false);

  // Load the saved cart from the backend after login
  useEffect(() => {
    loaded.current = false;
    if (!token) {
      setItems([]);
      return;
    }
    getUserData()
      .then((d) =>
        setItems((cur) => {
          const saved = d.cart || [];
          // keep what was added as a guest alongside the saved cart
          return [...saved, ...cur.filter((c) => !saved.some((i) => i.key === c.key))];
        }),
      )
      .catch(() => {})
      .finally(() => {
        loaded.current = true;
      });
  }, [token]);

  // Save cart to the backend whenever it changes (logged-in users only)
  useEffect(() => {
    if (!token || !loaded.current) return;
    const t = setTimeout(() => saveCart(items).catch(() => {}), 500);
    return () => clearTimeout(t);
  }, [items, token]);

  // never let a quantity go above the available stock
  const cap = (qty, stock) => Math.min(qty, stock ?? Infinity);

  const add = (product, qty = 1) =>
    setItems((cur) => {
      const key = `${product.id}-default`;
      if (product.stock === 0) return cur;
      return cur.some((i) => i.key === key)
        ? cur.map((i) =>
            i.key === key ? { ...i, stock: product.stock, qty: cap(i.qty + qty, product.stock) } : i,
          )
        : [...cur, { ...product, key, color: "default", qty: cap(qty, product.stock) }];
    });

  const inc = (key) =>
    setItems((c) => c.map((i) => (i.key === key ? { ...i, qty: cap(i.qty + 1, i.stock) } : i)));
  const dec = (key) =>
    setItems((c) => c.map((i) => (i.key === key ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0));
  const remove = (key) => setItems((c) => c.filter((i) => i.key !== key));
  const clear = () => setItems([]);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((n, i) => n + i.qty * i.price, 0);

  return (
    <CartContext.Provider value={{ items, add, inc, dec, remove, clear, count, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}
