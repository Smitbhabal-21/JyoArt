"use client";

import React, { useState, useEffect } from "react";

const reviews = [
  {
    id: 1,
    name: "Aarti Sharma",
    role: "Art Collector",
    content: "I recently purchased 'Golden Reverie' and the piece completely transformed my living room. The detail and passion in Dr. Bhabal's work is unmatched. Will definitely buy again!",
    rating: 5,
  },
  {
    id: 2,
    name: "Rajiv Desai",
    role: "Interior Designer",
    content: "As an interior designer, finding authentic, high-quality Indian contemporary art is difficult. JyoArt has become my go-to gallery for client projects. Absolutely stunning.",
    rating: 5,
  },
  {
    id: 3,
    name: "Meera Patel",
    role: "Art Enthusiast",
    content: "The vibrant colors in 'Monsoon Melodies' evoke so much emotion. The delivery was fast, securely packaged, and the UPI payment process via Razorpay was seamless.",
    rating: 5,
  },
  {
    id: 4,
    name: "Kabir Singh",
    role: "First-time Buyer",
    content: "I was hesitant to buy art online, but the quality of the canvas and the framing is premium. The 5-star rating doesn't do justice to how beautiful the painting is in person.",
    rating: 5,
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="page-section" style={{ background: "var(--bg-tertiary)" }} id="testimonials-section">
      <div className="container text-center">
        <p className="section-subtitle">What Our Collectors Say</p>
        <h2>
          Customer <span className="heading-accent">Reviews</span>
        </h2>
        <div className="divider" style={{ margin: "var(--space-md) auto var(--space-2xl)" }} />
        
        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", minHeight: "220px" }}>
          {reviews.map((review, index) => (
            <div
              key={review.id}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                opacity: currentIndex === index ? 1 : 0,
                transform: currentIndex === index ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.5s ease-in-out",
                pointerEvents: currentIndex === index ? "auto" : "none",
              }}
            >
              <div className="glass-card" style={{ padding: "var(--space-2xl)", background: "var(--bg-primary)" }}>
                <div style={{ color: "var(--gold-primary)", fontSize: "1.5rem", marginBottom: "var(--space-md)" }}>
                  {"★".repeat(review.rating)}
                </div>
                <p style={{ fontSize: "1.2rem", fontStyle: "italic", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "var(--space-lg)" }}>
                  "{review.content}"
                </p>
                <div>
                  <h4 style={{ fontFamily: "var(--font-heading)", color: "var(--text-primary)" }}>{review.name}</h4>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "var(--space-xl)" }}>
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: currentIndex === index ? "var(--gold-primary)" : "var(--border-color)",
                border: "none",
                cursor: "pointer",
                transition: "background 0.3s"
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
