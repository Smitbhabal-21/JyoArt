"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "./CartProvider";

interface ArtCardProps {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  medium: string;
  dimensions: string;
}

export default function ArtCard({
  id,
  name,
  price,
  category,
  image,
  medium,
  dimensions,
}: ArtCardProps) {
  const router = useRouter();
  const { addItem, items } = useCart();
  const isInCart = items.some((item) => item.id === id);

  const formatPrice = (p: number) => {
    return new Intl.NumberFormat("en-IN").format(p);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isInCart) {
      addItem({ id, name, price, image, category, medium });
    }
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isInCart) {
      addItem({ id, name, price, image, category, medium });
    }
    router.push("/checkout");
  };

  return (
    <Link href={`/gallery/${id}`} className="art-card pearl-hover" id={`art-card-${id}`}>
      <div className="art-card-image">
        <img src={image} alt={name} loading="lazy" />
        <div className="art-card-overlay">
          <span className="art-card-quick-view">View Details →</span>
        </div>
      </div>
      <div className="art-card-body">
        <div className="art-card-category">{category}</div>
        <h3 className="art-card-title">{name}</h3>
        <p className="art-card-medium">
          {medium} · {dimensions}
        </p>
        <div className="art-card-footer">
          <div className="art-card-price">
            <span className="currency">₹</span>
            {formatPrice(price)}
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              className="art-card-btn"
              style={{ background: "transparent", color: "var(--text-primary)", border: "1px solid var(--border-color)", padding: "0.5rem 0.8rem", fontSize: "0.85rem" }}
              onClick={handleAddToCart}
              disabled={isInCart}
              id={`add-to-cart-${id}`}
            >
              {isInCart ? "In Cart ✓" : "Add to Cart"}
            </button>
            <button
              className="art-card-btn"
              style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}
              onClick={handleBuyNow}
              id={`buy-now-${id}`}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
