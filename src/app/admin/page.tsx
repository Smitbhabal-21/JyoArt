"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [seedLoading, setSeedLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        // Basic auth implementation. In production, HttpOnly cookie should be set by the server.
        // But for this simple implementation, if the server returns a token, we set it.
        if (data.token) {
          document.cookie = `jyoart_admin_token=${data.token}; path=/; max-age=86400; SameSite=Lax`;
        }
        router.push("/admin/dashboard");
      } else {
        setError(data.error || "Invalid credentials");
      }
    } catch (err) {
      setError("An error occurred during login");
    } finally {
      setLoading(false);
    }
  };

  const handleSeed = async (e: React.MouseEvent) => {
    e.preventDefault();
    setSeedLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/admin/seed", {
        method: "POST",
      });
      
      const data = await res.json();
      
      if (res.ok) {
        alert("Database seeded successfully! You can now login with: \nEmail: jyotibhabal@gmail.com\nPassword: admin123");
      } else {
        setError(data.error || "Failed to seed database");
      }
    } catch (err) {
      setError("An error occurred while seeding");
    } finally {
      setSeedLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card animate-fade-in">
        <div style={{ textAlign: "center", marginBottom: "var(--space-2xl)" }}>
          <Link href="/" style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", color: "var(--gold-primary)" }}>
            JyoArt
          </Link>
        </div>
        <h1 className="login-title">Admin Access</h1>
        
        {error && (
          <div style={{ padding: "12px", background: "rgba(224, 85, 85, 0.1)", border: "1px solid rgba(224, 85, 85, 0.3)", color: "var(--accent-error)", borderRadius: "var(--radius-sm)", marginBottom: "var(--space-lg)", textAlign: "center" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              name="email" 
              className="form-input" 
              value={formData.email} 
              onChange={handleInputChange} 
              required 
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              name="password" 
              className="form-input" 
              value={formData.password} 
              onChange={handleInputChange} 
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? "Authenticating..." : "Sign In"}
          </button>
        </form>

        <div style={{ marginTop: "var(--space-2xl)", textAlign: "center" }}>
          <button 
            onClick={handleSeed}
            disabled={seedLoading}
            style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: "0.75rem", cursor: "pointer", textDecoration: "underline" }}
          >
            {seedLoading ? "Seeding..." : "First time setup? Seed Database"}
          </button>
        </div>
      </div>
    </div>
  );
}
