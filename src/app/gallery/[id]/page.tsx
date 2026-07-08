"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import ArtCard from "@/components/ArtCard";
import Link from "next/link";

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

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { addItem, items } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [resolvedParams, setResolvedParams] = useState<{ id: string } | null>(null);

  useEffect(() => {
    params.then((p) => setResolvedParams(p));
  }, [params]);

  useEffect(() => {
    if (!resolvedParams) return;
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${resolvedParams.id}`);
        if (!res.ok) {
           setLoading(false);
           return;
        }
        const data = await res.json();
        setProduct(data);

        // Fetch related products
        const relatedRes = await fetch(`/api/products?category=${data.category}`);
        if (relatedRes.ok) {
           const relatedData = await relatedRes.json();
           const relatedArr = Array.isArray(relatedData) ? relatedData : relatedData.products || [];
           const filtered = relatedArr
              .filter((p: Product) => p.id !== data.id)
              .slice(0, 3);
           setRelated(filtered);
        }
      } catch (err) {
        console.error("Error fetching product", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [resolvedParams]);

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: "calc(var(--navbar-height) + var(--space-3xl))", minHeight: "100vh" }}>
        <div className="product-detail">
          <div className="skeleton" style={{ aspectRatio: "1" }} />
          <div className="product-info">
             <div className="skeleton" style={{ width: "100px", height: "24px", marginBottom: "1rem" }} />
             <div className="skeleton" style={{ width: "80%", height: "40px", marginBottom: "1rem" }} />
             <div className="skeleton" style={{ width: "40%", height: "30px", marginBottom: "2rem" }} />
             <div className="skeleton" style={{ width: "100%", height: "100px", marginBottom: "2rem" }} />
             <div className="skeleton" style={{ width: "100%", height: "80px", marginBottom: "2rem" }} />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container text-center" style={{ paddingTop: "150px", minHeight: "100vh" }}>
        <h2>Product Not Found</h2>
        <p className="text-muted mt-1">The artwork you are looking for does not exist or has been removed.</p>
        <Link href="/gallery" className="btn btn-primary mt-2">Back to Gallery</Link>
      </div>
    );
  }

  const images = JSON.parse(product.images);
  const mainImage = images[0];
  const isInCart = items.some((item) => item.id === product.id);

  const formatPrice = (p: number) => {
    return new Intl.NumberFormat("en-IN").format(p);
  };

  const handleAddToCart = () => {
    if (!isInCart) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: mainImage,
        category: product.category,
        medium: product.medium,
      });
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/cart");
  };

  return (
    <>
      <div className="container" style={{ minHeight: "80vh" }}>
        <div className="product-detail">
          <div className="product-image-container animate-fade-in">
            <img src={mainImage} alt={product.name} />
          </div>
          <div className="product-info animate-fade-in animate-delay-2">
            <div className="product-category-tag">{product.category}</div>
            <h1 className="product-title">{product.name}</h1>
            <div className="product-price">
              <span className="currency">₹</span>{formatPrice(product.price)}
            </div>
            <div className="product-description">
              {product.description}
            </div>

            <div className="product-meta">
              <div className="product-meta-item">
                <span className="product-meta-label">Medium</span>
                <span className="product-meta-value">{product.medium}</span>
              </div>
              <div className="product-meta-item">
                <span className="product-meta-label">Dimensions</span>
                <span className="product-meta-value">{product.dimensions}</span>
              </div>
              <div className="product-meta-item">
                <span className="product-meta-label">Availability</span>
                <span className="product-meta-value" style={{ color: product.isAvailable ? "var(--accent-success)" : "var(--accent-error)" }}>
                  {product.isAvailable ? "Available" : "Sold Out"}
                </span>
              </div>
              <div className="product-meta-item">
                <span className="product-meta-label">Shipping</span>
                <span className="product-meta-value">Free within India</span>
              </div>
            </div>

            {product.isAvailable ? (
              <div className="product-actions">
                <button
                  className="btn btn-primary btn-lg"
                  onClick={handleAddToCart}
                  disabled={isInCart}
                  style={{ flex: 1 }}
                >
                  {isInCart ? "In Cart ✓" : "Add to Cart"}
                </button>
                <button
                  className="btn btn-outline btn-lg"
                  onClick={handleBuyNow}
                  style={{ flex: 1 }}
                >
                  Buy Now
                </button>
              </div>
            ) : (
               <div className="text-center" style={{ padding: "1rem", background: "var(--bg-tertiary)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-sm)" }}>
                  <p className="text-muted">This artwork has already been sold.</p>
               </div>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="page-section" style={{ background: "var(--bg-secondary)", marginTop: "var(--space-4xl)" }}>
          <div className="container">
            <div className="section-header">
              <h2 style={{ fontSize: "2rem" }}>Related Artworks</h2>
              <div className="divider" style={{ margin: "var(--space-md) auto" }} />
            </div>
            <div className="art-grid">
              {related.map((r, index) => {
                 const rImages = JSON.parse(r.images);
                 return (
                   <div key={r.id} className={`animate-fade-in animate-delay-${index + 1}`}>
                     <ArtCard
                       id={r.id}
                       name={r.name}
                       price={r.price}
                       category={r.category}
                       image={rImages[0]}
                       medium={r.medium}
                       dimensions={r.dimensions}
                     />
                   </div>
                 )
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
