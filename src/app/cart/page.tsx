"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function CartPage() {
  const { items, removeItem, totalAmount, totalItems } = useCart();

  const formatPrice = (p: number) => {
    return new Intl.NumberFormat("en-IN").format(p);
  };

  if (items.length === 0) {
    return (
      <div className="cart-container container">
        <div className="cart-empty animate-fade-in">
          <div className="cart-empty-icon">🎨</div>
          <h3>Your Collection is Empty</h3>
          <p className="text-muted" style={{ marginBottom: "var(--space-2xl)" }}>
            Explore our gallery to find the perfect artwork for your space.
          </p>
          <Link href="/gallery" className="btn btn-primary">
            Explore Gallery
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container container animate-fade-in">
      <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "2.5rem", marginBottom: "var(--space-3xl)" }}>
        Shopping Cart <span className="text-muted" style={{ fontSize: "1.2rem" }}>({totalItems} items)</span>
      </h1>

      <div className="cart-grid">
        <div className="cart-items-column">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="cart-item-details">
                <div>
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-meta">{item.medium}</div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                  <div className="cart-item-price">
                    <span className="currency" style={{ fontSize: "0.9rem", fontWeight: "normal" }}>₹</span>
                    {formatPrice(item.price)}
                  </div>
                  <button 
                    className="cart-item-remove"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary-column">
          <div className="cart-summary">
            <h2 className="cart-summary-title">Order Summary</h2>
            
            {items.map((item) => (
              <div key={item.id} className="cart-summary-row text-muted">
                <span style={{ paddingRight: "10px" }}>{item.name}</span>
                <span>₹{formatPrice(item.price)}</span>
              </div>
            ))}
            
            <div className="cart-summary-row mt-1 text-muted">
              <span>Subtotal</span>
              <span>₹{formatPrice(totalAmount)}</span>
            </div>
            
            <div className="cart-summary-row text-muted">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="cart-summary-row total">
              <span>Total</span>
              <span>₹{formatPrice(totalAmount)}</span>
            </div>

            <Link href="/checkout" className="btn btn-primary w-full mt-2" style={{ textAlign: "center" }}>
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
