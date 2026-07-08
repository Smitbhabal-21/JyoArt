"use client";

import React from "react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="container">
        <div className="about-hero animate-fade-in">
          <div className="glass-card" style={{ textAlign: "center", padding: "var(--space-4xl) var(--space-2xl)" }}>
            <div
              style={{
                width: 140,
                height: 140,
                borderRadius: "50%",
                background: "var(--gold-glow)",
                border: "2px solid var(--gold-primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto var(--space-xl)",
                fontSize: "3rem",
                fontFamily: "var(--font-heading)",
                color: "var(--gold-light)",
                boxShadow: "var(--shadow-gold)"
              }}
            >
              JB
            </div>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", marginBottom: "var(--space-xs)" }}>
              Dr. Jyoti S. Bhabal
            </h2>
            <p className="text-gold" style={{ fontSize: "0.9rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "var(--space-lg)" }}>
              Professor & Artist
            </p>
            <p className="text-muted" style={{ fontSize: "0.95rem", lineHeight: 1.6, maxWidth: "300px", margin: "0 auto" }}>
              Bridging the worlds of academic research and fine arts through continuous exploration of human emotion, spirituality, and cultural heritage.
            </p>
          </div>

          <div style={{ padding: "0 var(--space-xl)" }}>
            <p className="section-subtitle">About the Artist</p>
            <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "var(--space-lg)" }}>
              Dr. Jyoti S. <span className="heading-accent">Bhabal</span>
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", lineHeight: 1.8, marginBottom: "var(--space-xl)" }}>
              Dr. Jyoti S. Bhabal is an Associate Professor with over two decades of experience in academia. Alongside her distinguished career in education and research, she nurtures a profound passion for the fine arts, channeling her experiences and insights into evocative paintings and sculptures.
            </p>
            <blockquote style={{ 
              fontStyle: "italic", 
              fontSize: "1.2rem", 
              fontFamily: "var(--font-heading)", 
              color: "var(--gold-light)",
              borderLeft: "2px solid var(--gold-primary)",
              paddingLeft: "var(--space-md)",
              margin: "var(--space-2xl) 0"
            }}>
              "Art is the most profound expression of our inner truth. Whether through the structured discipline of research or the free flow of paint on canvas, we are always searching for meaning."
            </blockquote>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container">
        <div className="about-stats animate-fade-in animate-delay-2">
          <div className="about-stat">
            <div className="about-stat-number">20+</div>
            <div className="about-stat-label">Years of Experience</div>
          </div>
          <div className="about-stat">
            <div className="about-stat-number">29+</div>
            <div className="about-stat-label">Publications</div>
          </div>
          <div className="about-stat">
            <div className="about-stat-number">6+</div>
            <div className="about-stat-label">PhD Students Guided</div>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="page-section" style={{ background: "var(--bg-secondary)", marginTop: "var(--space-4xl)" }}>
        <div className="container">
          <div className="section-header">
            <p className="section-subtitle">The Journey</p>
            <h2>Academic & Artistic <span className="heading-accent">Path</span></h2>
            <div className="divider" />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "var(--space-2xl)" }}>
            <div className="glass-card">
              <h3 style={{ color: "var(--gold-light)", marginBottom: "var(--space-md)" }}>Education</h3>
              <ul style={{ listStyle: "none", color: "var(--text-secondary)", lineHeight: 1.8 }}>
                <li style={{ marginBottom: "var(--space-sm)" }}><strong>PhD in Library & Information Science</strong><br/>SNDT Women's University (2014)</li>
                <li style={{ marginBottom: "var(--space-sm)" }}><strong>MLISc (Master's)</strong> - First Class<br/>SNDT Women's University (1999)</li>
                <li style={{ marginBottom: "var(--space-sm)" }}><strong>BLISc (Bachelor's)</strong> - Ranked 3rd<br/>SNDT Women's University (1998)</li>
                <li><strong>B.Com</strong> - First Class<br/>M L Dahanukar College (1997)</li>
              </ul>
            </div>

            <div className="glass-card">
              <h3 style={{ color: "var(--gold-light)", marginBottom: "var(--space-md)" }}>Professional Experience</h3>
              <ul style={{ listStyle: "none", color: "var(--text-secondary)", lineHeight: 1.8 }}>
                <li style={{ marginBottom: "var(--space-sm)" }}><strong>Professor</strong><br/>SHPT School of Library Science, SNDT Women's University (July 2000 - Present)</li>
                <li style={{ marginBottom: "var(--space-sm)" }}><strong>Associate Dean</strong><br/>Faculty of Interdisciplinary (2025)</li>
                <li style={{ marginBottom: "var(--space-sm)" }}><strong>PhD Supervisor</strong><br/>Guiding numerous PhD candidates</li>
                <li><strong>Coordinator</strong><br/>MLISc Internship Programme (2014-Present)</li>
              </ul>
            </div>

            <div className="glass-card">
              <h3 style={{ color: "var(--gold-light)", marginBottom: "var(--space-md)" }}>Awards & Global Reach</h3>
              <ul style={{ listStyle: "none", color: "var(--text-secondary)", lineHeight: 1.8 }}>
                <li style={{ marginBottom: "var(--space-sm)" }}><strong>Best Paper Award</strong><br/>International Symposium at IIT Kharagpur (2023)</li>
                <li style={{ marginBottom: "var(--space-sm)" }}><strong>UGC Fellowship</strong><br/>Faculty Improvement Program (2011-2013)</li>
                <li style={{ marginBottom: "var(--space-sm)" }}><strong>International Presentations</strong><br/>Saigon, Vietnam (2022)</li>
                <li><strong>International Conferences</strong><br/>Athens, Greece (2014)<br/>Amsterdam, Netherlands (2008)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="page-section">
        <div className="container text-center">
          <h2 style={{ marginBottom: "var(--space-lg)" }}>Explore the <span className="heading-accent">Collection</span></h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto var(--space-2xl)", lineHeight: 1.8 }}>
            Experience the unique blend of academic rigor and artistic expression in Dr. Bhabal's original works.
          </p>
          <div style={{ display: "flex", gap: "var(--space-md)", justifyContent: "center" }}>
            <Link href="/gallery" className="btn btn-primary btn-lg">View Gallery</Link>
            <Link href="/contact" className="btn btn-outline btn-lg">Contact</Link>
          </div>
        </div>
      </section>
    </>
  );
}
