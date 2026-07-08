"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("products");
  const [loading, setLoading] = useState(true);
  
  // Stats state
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    revenue: 0,
    messages: 0
  });

  // Data state
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);

  // Add Product Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "PAINTING",
    images: '["/images/art/painting1.png"]',
    medium: "",
    dimensions: "",
    isAvailable: true,
    isFeatured: false
  });

  // Initial Data Fetch
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch products (public route)
        const prodRes = await fetch("/api/products");
        const prodData = await prodRes.json();
        if (prodRes.ok) {
           setProducts(prodData.products || []);
        }

        // Fetch orders (protected route)
        const orderRes = await fetch("/api/orders");
        if (orderRes.status === 401) {
          router.push("/admin");
          return;
        }
        const orderData = await orderRes.json();
        if (orderRes.ok) {
           setOrders(orderData.orders || []);
        }

        // Fetch messages (protected route)
        const msgRes = await fetch("/api/contact");
        const msgData = await msgRes.json();
        if (msgRes.ok) {
           setMessages(msgData.messages || []);
        }

        // Calculate stats
        const totalRevenue = (orderData.orders || [])
           .filter((o: any) => o.paymentStatus === "paid")
           .reduce((sum: number, o: any) => sum + o.totalAmount, 0);

        setStats({
          products: prodData.products?.length || 0,
          orders: orderData.orders?.length || 0,
          revenue: totalRevenue,
          messages: msgData.messages?.length || 0
        });

      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  const formatPrice = (p: number) => new Intl.NumberFormat("en-IN").format(p);
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  const handleLogout = () => {
    document.cookie = "jyoart_admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    router.push("/admin");
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...newProduct,
        price: parseFloat(newProduct.price)
      };
      
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        setProducts([data.product, ...products]);
        setStats({ ...stats, products: stats.products + 1 });
        setShowAddModal(false);
        // Reset form
        setNewProduct({
          name: "", description: "", price: "", category: "PAINTING", images: '["/images/art/painting1.png"]', medium: "", dimensions: "", isAvailable: true, isFeatured: false
        });
      } else {
        alert("Failed to add product");
      }
    } catch (err) {
      alert("Error adding product");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Are you sure you want to delete this artwork?")) return;
    
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE"
      });
      
      if (res.ok) {
        setProducts(products.filter(p => p.id !== id));
        setStats({ ...stats, products: stats.products - 1 });
      }
    } catch (err) {
      alert("Error deleting product");
    }
  };

  if (loading) {
    return (
      <div className="container text-center" style={{ paddingTop: "150px", minHeight: "100vh" }}>
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: "var(--navbar-height)", minHeight: "100vh", paddingBottom: "var(--space-4xl)" }}>
      {/* Top Bar */}
      <div style={{ background: "var(--bg-secondary)", padding: "var(--space-md) var(--space-xl)", borderBottom: "1px solid var(--border-color)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ fontFamily: "var(--font-heading)" }}>Admin Dashboard</h2>
        <button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button>
      </div>

      <div className="container mt-3">
        {/* Stats Grid */}
        <div className="admin-stat-grid animate-fade-in">
          <div className="admin-stat-card">
            <div className="admin-stat-label">Total Artworks</div>
            <div className="admin-stat-value">{stats.products}</div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-label">Total Orders</div>
            <div className="admin-stat-value">{stats.orders}</div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-label">Total Revenue</div>
            <div className="admin-stat-value">₹{formatPrice(stats.revenue)}</div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-label">Messages</div>
            <div className="admin-stat-value">{stats.messages}</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="gallery-filters mt-3 animate-fade-in" style={{ justifyContent: "flex-start" }}>
          <button 
            className={`filter-btn ${activeTab === "products" ? "active" : ""}`}
            onClick={() => setActiveTab("products")}
          >
            Artworks
          </button>
          <button 
            className={`filter-btn ${activeTab === "orders" ? "active" : ""}`}
            onClick={() => setActiveTab("orders")}
          >
            Orders
          </button>
          <button 
            className={`filter-btn ${activeTab === "messages" ? "active" : ""}`}
            onClick={() => setActiveTab("messages")}
          >
            Messages
          </button>
        </div>

        {/* Content Area */}
        <div className="glass-card animate-fade-in" style={{ padding: "var(--space-xl)" }}>
          
          {/* PRODUCTS TAB */}
          {activeTab === "products" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-lg)" }}>
                <h3>Manage Collection</h3>
                <button className="btn btn-primary btn-sm" onClick={() => setShowAddModal(true)}>
                  + Add Artwork
                </button>
              </div>
              
              <div style={{ overflowX: "auto" }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => {
                      const img = JSON.parse(p.images)[0];
                      return (
                        <tr key={p.id}>
                          <td><img src={img} alt={p.name} style={{ width: "40px", height: "40px", objectFit: "cover", borderRadius: "4px" }} /></td>
                          <td style={{ fontWeight: 500 }}>{p.name} {p.isFeatured && <span style={{ color: "var(--gold-primary)", fontSize: "0.7rem", marginLeft: "4px" }}>★</span>}</td>
                          <td>{p.category}</td>
                          <td>₹{formatPrice(p.price)}</td>
                          <td>
                            <span className={`badge ${p.isAvailable ? 'badge-success' : 'badge-error'}`}>
                              {p.isAvailable ? 'Available' : 'Sold'}
                            </span>
                          </td>
                          <td>
                            <button onClick={() => handleDeleteProduct(p.id)} style={{ background: "none", border: "none", color: "var(--accent-error)", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 }}>Delete</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === "orders" && (
            <div>
              <h3 style={{ marginBottom: "var(--space-lg)" }}>Recent Orders</h3>
              <div style={{ overflowX: "auto" }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Total</th>
                      <th>Payment</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.length > 0 ? orders.map((o) => (
                      <tr key={o.id}>
                        <td style={{ fontFamily: "monospace", fontSize: "0.75rem" }}>{o.id.substring(0, 8)}...</td>
                        <td>
                          <div style={{ fontWeight: 500 }}>{o.customerName}</div>
                          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{o.customerEmail}</div>
                        </td>
                        <td>{formatDate(o.createdAt)}</td>
                        <td style={{ fontWeight: 600, color: "var(--gold-light)" }}>₹{formatPrice(o.totalAmount)}</td>
                        <td>
                          <span className={`badge ${o.paymentStatus === 'paid' ? 'badge-success' : o.paymentStatus === 'pending' ? 'badge-warning' : 'badge-error'}`}>
                            {o.paymentStatus}
                          </span>
                        </td>
                        <td>
                          <span className={`badge badge-gold`}>
                            {o.orderStatus}
                          </span>
                        </td>
                      </tr>
                    )) : (
                      <tr><td colSpan={6} style={{ textAlign: "center", padding: "var(--space-2xl)" }}>No orders yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MESSAGES TAB */}
          {activeTab === "messages" && (
            <div>
              <h3 style={{ marginBottom: "var(--space-lg)" }}>Contact Messages</h3>
              <div style={{ overflowX: "auto" }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>From</th>
                      <th>Subject</th>
                      <th>Message Preview</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {messages.length > 0 ? messages.map((m) => (
                      <tr key={m.id}>
                        <td>{formatDate(m.createdAt)}</td>
                        <td>
                          <div style={{ fontWeight: 500 }}>{m.name}</div>
                          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{m.email}</div>
                        </td>
                        <td style={{ fontWeight: 500 }}>{m.subject}</td>
                        <td style={{ maxWidth: "200px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.message}</td>
                        <td>
                          <a href={`mailto:${m.email}?subject=Re: ${m.subject}`} className="btn btn-outline btn-sm" style={{ padding: "4px 8px", fontSize: "0.7rem" }}>Reply</a>
                        </td>
                      </tr>
                    )) : (
                      <tr><td colSpan={5} style={{ textAlign: "center", padding: "var(--space-2xl)" }}>No messages yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(5px)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: "var(--space-xl)" }}>
          <div className="glass-card animate-fade-in" style={{ width: "100%", maxWidth: "600px", maxHeight: "90vh", overflowY: "auto", background: "var(--bg-secondary)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--space-lg)" }}>
              <h3>Add New Artwork</h3>
              <button onClick={() => setShowAddModal(false)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: "1.5rem" }}>&times;</button>
            </div>
            
            <form onSubmit={handleAddProduct}>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input type="text" className="form-input" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} required />
              </div>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-md)" }}>
                <div className="form-group">
                  <label className="form-label">Price (₹)</label>
                  <input type="number" className="form-input" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-select" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})}>
                    <option value="PAINTING">Painting</option>
                  </select>
                </div>
              </div>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-md)" }}>
                <div className="form-group">
                  <label className="form-label">Medium (e.g., Oil on Canvas)</label>
                  <input type="text" className="form-input" value={newProduct.medium} onChange={e => setNewProduct({...newProduct, medium: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Dimensions (e.g., 24x36 inches)</label>
                  <input type="text" className="form-input" value={newProduct.dimensions} onChange={e => setNewProduct({...newProduct, dimensions: e.target.value})} required />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Image Path (e.g., /images/art/painting1.png)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={JSON.parse(newProduct.images)[0]} 
                  onChange={e => setNewProduct({...newProduct, images: JSON.stringify([e.target.value])})} 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" style={{ minHeight: "80px" }} value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} required></textarea>
              </div>

              <div style={{ display: "flex", gap: "var(--space-lg)", marginBottom: "var(--space-xl)" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", cursor: "pointer" }}>
                  <input type="checkbox" checked={newProduct.isAvailable} onChange={e => setNewProduct({...newProduct, isAvailable: e.target.checked})} />
                  Available for Sale
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", cursor: "pointer" }}>
                  <input type="checkbox" checked={newProduct.isFeatured} onChange={e => setNewProduct({...newProduct, isFeatured: e.target.checked})} />
                  Featured on Homepage
                </label>
              </div>

              <div style={{ display: "flex", gap: "var(--space-md)", justifyContent: "flex-end" }}>
                <button type="button" className="btn btn-outline" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Artwork</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
