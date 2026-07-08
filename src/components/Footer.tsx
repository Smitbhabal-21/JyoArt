import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">JyoArt</div>
            <p className="footer-desc">
              Exquisite Indian art — paintings and sculptures that capture the
              essence of tradition, spirituality, and contemporary vision.
              Each piece is a unique expression of artistic mastery.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              <li><Link href="/gallery?category=PAINTING">Paintings</Link></li>
              <li><Link href="/gallery?category=SCULPTURE">Sculptures</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-links">
              <li>
                <a href="mailto:jyotibhabal@gmail.com">jyotibhabal@gmail.com</a>
              </li>
              <li>
                <a href="tel:+919869225905">+91 9869225905</a>
              </li>
              <li>Mumbai 400020, India</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} JyoArt. All rights reserved.</p>
          <p>
            Crafted with ♥ by{" "}
            <span style={{ color: "var(--gold-primary)" }}>
              Dr. Jyoti S. Bhabal
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
