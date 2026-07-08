"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ArtCard from "@/components/ArtCard";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string;
  medium: string;
  dimensions: string;
  isAvailable: boolean;
  isFeatured: boolean;
}

function GalleryContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "ALL";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(initialCategory);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    let url = "/api/products";
    if (filter !== "ALL") {
      url += `?category=${filter}`;
    }

    fetch(url, { signal: controller.signal })
      .then((r) => r.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : data.products || []);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Error fetching products", err);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [filter]);

  return (
    <>
      <div className="section-header">
        <p className="section-subtitle">Gallery</p>
        <h2>Our Collection</h2>
        <div className="divider" />
      </div>



      {loading ? (
        <div className="art-grid">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="art-card">
              <div className="skeleton" style={{ aspectRatio: "4/3" }} />
              <div style={{ padding: "1.5rem" }}>
                <div
                  className="skeleton"
                  style={{ height: 14, width: "40%", marginBottom: 8 }}
                />
                <div
                  className="skeleton"
                  style={{ height: 20, width: "80%", marginBottom: 8 }}
                />
                <div className="skeleton" style={{ height: 14, width: "60%" }} />
              </div>
            </div>
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="art-grid">
          {products.map((product, index) => {
            const images = JSON.parse(product.images);
            return (
              <div
                key={product.id}
                className={`animate-fade-in animate-delay-${(index % 5) + 1}`}
              >
                <ArtCard
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  category={product.category}
                  image={images[0]}
                  medium={product.medium}
                  dimensions={product.dimensions}
                />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center" style={{ padding: "4rem 0" }}>
          <p className="text-muted" style={{ fontSize: "1.1rem" }}>
            No artworks found in this category.
          </p>
        </div>
      )}
    </>
  );
}

export default function GalleryPage() {
  return (
    <div
      className="container"
      style={{ paddingTop: "calc(var(--navbar-height) + var(--space-3xl))", minHeight: "100vh" }}
    >
      <React.Suspense fallback={<div className="text-center mt-3">Loading gallery...</div>}>
        <GalleryContent />
      </React.Suspense>
    </div>
  );
}
