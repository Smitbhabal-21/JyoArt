"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import ArtCard from "@/components/ArtCard";
import Testimonials from "@/components/Testimonials";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  images: string;
  medium: string;
  dimensions: string;
  isFeatured: boolean;
}

export default function HomePage() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/products?featured=true", { signal: controller.signal })
      .then((r) => r.json())
      .then((data) => {
        setFeatured(Array.isArray(data) ? data : data.products || []);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setLoading(false);
        }
      });
      
    return () => controller.abort();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="hero pearl-bg" id="hero-section">
        <div className="hero-bg">
          <div className="hero-float" />
          <div className="hero-float" />
          <div className="hero-float" />
        </div>
        <div className="hero-content">
          <div className="hero-badge">Exquisite Collection</div>
          <h1>
            Elevating Spaces with <span className="heading-accent">Artistry</span>
          </h1>
          <p className="hero-subtitle">
            Discover original paintings that capture the essence of refined artistry — each piece a unique expression of passion, elegance, and contemporary vision.
          </p>
          <div className="hero-cta-group">
            <Link href="/gallery" className="btn btn-primary btn-lg" id="hero-explore-btn">
              Explore Collection
            </Link>
            <Link href="/about" className="btn btn-outline btn-lg" id="hero-about-btn">
              About the Artist
            </Link>
          </div>
        </div>
      </section>



      {/* Featured Artworks */}
      <section
        className="page-section"
        style={{ background: "var(--bg-secondary)" }}
        id="featured-section"
      >
        <div className="container">
          <div className="section-header">
            <p className="section-subtitle">Handpicked for You</p>
            <h2>
              Featured <span className="heading-accent">Artworks</span>
            </h2>
            <div className="divider" />
            <p>
              A curated selection of our most beloved pieces, each carrying a
              unique story and unmatched craftsmanship.
            </p>
          </div>

          {loading ? (
            <div className="art-grid">
              {[1, 2, 3].map((i) => (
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
                    <div
                      className="skeleton"
                      style={{ height: 14, width: "60%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="art-grid">
              {featured.map((product, index) => {
                const images = JSON.parse(product.images);
                return (
                  <div
                    key={product.id}
                    className={`animate-fade-in animate-delay-${index + 1}`}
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
                Collection coming soon. Please check back later!
              </p>
              <p
                className="text-muted"
                style={{ fontSize: "0.85rem", marginTop: "0.5rem" }}
              >
                If you&apos;re the admin, visit{" "}
                <code style={{ color: "var(--gold-primary)" }}>/admin</code> to
                seed the database.
              </p>
            </div>
          )}

          <div className="text-center mt-3">
            <Link href="/gallery" className="btn btn-outline" id="view-all-btn">
              View All Artworks →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* Artist Teaser */}
      <section className="page-section" id="artist-teaser">
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "var(--space-3xl)",
              alignItems: "center",
            }}
          >
            <div>
              <p className="section-subtitle">The Artist</p>
              <h2>
                Dr. Jyoti S.{" "}
                <span className="heading-accent">Bhabal</span>
              </h2>
              <div className="divider" style={{ margin: "var(--space-lg) 0" }} />
              <p
                style={{
                  color: "var(--text-secondary)",
                  lineHeight: 1.8,
                  marginBottom: "var(--space-lg)",
                }}
              >
                A distinguished academician and passionate artist, Dr. Bhabal
                brings over two decades of artistic vision to every creation.
                Her work bridges the timeless traditions of Indian art with
                contemporary expression, creating pieces that resonate with
                depth, beauty, and meaning.
              </p>
              <p
                style={{
                  color: "var(--text-secondary)",
                  lineHeight: 1.8,
                  marginBottom: "var(--space-2xl)",
                }}
              >
                Each painting is a reflection of her journey
                through culture, spirituality, and the vibrant landscapes of
                India — crafted with meticulous attention to detail and profound
                artistic sensibility.
              </p>
              <Link href="/about" className="btn btn-outline" id="learn-more-btn">
                Learn More →
              </Link>
            </div>
            <div style={{ position: "relative" }}>
              <div
                className="glass-card"
                style={{
                  textAlign: "center",
                  padding: "var(--space-3xl)",
                }}
              >
                <div
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    background: "var(--gold-glow)",
                    border: "2px solid var(--gold-primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto var(--space-xl)",
                    fontSize: "2.5rem",
                    fontFamily: "var(--font-heading)",
                    color: "var(--gold-light)",
                  }}
                >
                  JB
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.5rem",
                    marginBottom: "var(--space-sm)",
                  }}
                >
                  Dr. Jyoti S. Bhabal
                </h3>
                <p
                  style={{
                    color: "var(--gold-primary)",
                    fontSize: "0.85rem",
                    marginBottom: "var(--space-lg)",
                  }}
                >
                  Professor & Artist · Mumbai, India
                </p>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: "var(--space-md)",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "1.8rem",
                        color: "var(--gold-light)",
                      }}
                    >
                      20+
                    </div>
                    <div
                      style={{
                        fontSize: "0.65rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.15em",
                        color: "var(--text-muted)",
                      }}
                    >
                      Years
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "1.8rem",
                        color: "var(--gold-light)",
                      }}
                    >
                      29+
                    </div>
                    <div
                      style={{
                        fontSize: "0.65rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.15em",
                        color: "var(--text-muted)",
                      }}
                    >
                      Publications
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "1.8rem",
                        color: "var(--gold-light)",
                      }}
                    >
                      PhD
                    </div>
                    <div
                      style={{
                        fontSize: "0.65rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.15em",
                        color: "var(--text-muted)",
                      }}
                    >
                      Scholar
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="page-section"
        style={{ background: "var(--bg-secondary)" }}
        id="cta-section"
      >
        <div className="container text-center">
          <p className="section-subtitle">Begin Your Collection</p>
          <h2 style={{ marginBottom: "var(--space-lg)" }}>
            Own a Piece of{" "}
            <span className="heading-accent">Timeless Art</span>
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              maxWidth: 600,
              margin: "0 auto var(--space-2xl)",
              lineHeight: 1.8,
            }}
          >
            Every artwork in our collection is an original, one-of-a-kind piece.
            Start your art collection today and bring beauty, meaning, and
            inspiration into your space.
          </p>
          <div className="hero-cta-group">
            <Link href="/gallery" className="btn btn-primary btn-lg" id="cta-shop-btn">
              Shop Now
            </Link>
            <Link href="/contact" className="btn btn-outline btn-lg" id="cta-contact-btn">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
