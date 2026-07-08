"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { useCart } from "@/components/CartProvider";
import Link from "next/link";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalAmount, clearCart } = useCart();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const formatPrice = (p: number) => new Intl.NumberFormat("en-IN").format(p);

  // If cart is empty, redirect or show message
  if (items.length === 0) {
    return (
      <div className="container text-center" style={{ paddingTop: "150px", minHeight: "100vh" }}>
        <h2>Your Cart is Empty</h2>
        <p className="text-muted mt-1">Add items to your cart before proceeding to checkout.</p>
        <Link href="/gallery" className="btn btn-primary mt-2">Back to Gallery</Link>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      setError("Please fill in all shipping details.");
      return;
    }

    setLoading(true);

    try {
      // 1. Create order on server
      const res = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: totalAmount }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to create order");
      }

      // 2. Open Razorpay Checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: totalAmount * 100,
        currency: "INR",
        name: "JyoArt",
        description: "Exquisite Art Purchase",
        order_id: data.orderId,
        handler: async (response: any) => {
          try {
             // 3. Verify on server
             const verifyRes = await fetch("/api/payment/verify", {
               method: "POST",
               headers: { "Content-Type": "application/json" },
               body: JSON.stringify({
                 razorpay_order_id: response.razorpay_order_id,
                 razorpay_payment_id: response.razorpay_payment_id,
                 razorpay_signature: response.razorpay_signature,
                 customerName: formData.name,
                 customerEmail: formData.email,
                 customerPhone: formData.phone,
                 shippingAddress: formData.address,
                 items: JSON.stringify(items),
                 totalAmount: totalAmount
               }),
             });
             
             const verifyResult = await verifyRes.json();
             
             if (verifyResult.status === "success") {
               clearCart();
               router.push(`/order-success?orderId=${verifyResult.orderId}`);
             } else {
               setError("Payment verification failed. Please contact support.");
             }
          } catch (err) {
             console.error("Verification error", err);
             setError("An error occurred during verification.");
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        theme: { color: "#c9a96e" },
      };

      const paymentObject = new (window as any).Razorpay(options);
      paymentObject.open();
      
      paymentObject.on('payment.failed', function (response: any) {
         setError(`Payment Failed: ${response.error.description}`);
         setLoading(false);
      });
      
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      
      <div className="container animate-fade-in" style={{ paddingBottom: "var(--space-4xl)" }}>
        <div className="checkout-grid">
          
          <div className="checkout-form-column">
            <h2 className="checkout-section-title">Shipping Details</h2>
            
            {error && (
              <div style={{ padding: "12px", background: "rgba(224, 85, 85, 0.1)", border: "1px solid rgba(224, 85, 85, 0.3)", color: "var(--accent-error)", borderRadius: "var(--radius-sm)", marginBottom: "var(--space-lg)" }}>
                {error}
              </div>
            )}
            
            <form id="checkout-form" onSubmit={handlePayment}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  className="form-input" 
                  value={formData.name}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-lg)" }}>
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
                  <label className="form-label">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    className="form-input"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label className="form-label">Shipping Address (Full)</label>
                <textarea 
                  name="address" 
                  className="form-textarea" 
                  style={{ minHeight: "100px" }}
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
            </form>
          </div>

          <div className="cart-summary-column">
            <div className="cart-summary glass-card" style={{ padding: "var(--space-2xl)", position: "sticky", top: "120px" }}>
              <h2 className="checkout-section-title" style={{ marginTop: 0 }}>Order Summary</h2>
              
              {items.map((item) => (
                <div key={item.id} className="cart-summary-row text-muted" style={{ borderBottom: "1px dashed var(--border-color)", paddingBottom: "10px" }}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                     <span style={{ color: "var(--text-primary)" }}>{item.name}</span>
                     <span style={{ fontSize: "0.75rem" }}>{item.category}</span>
                  </div>
                  <span>₹{formatPrice(item.price)}</span>
                </div>
              ))}
              
              <div className="cart-summary-row total mt-2">
                <span>Total</span>
                <span>₹{formatPrice(totalAmount)}</span>
              </div>
              
              <div style={{ textAlign: "center", marginTop: "var(--space-md)", fontSize: "0.85rem", color: "var(--text-muted)", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span>🔒 Secure payment powered by Razorpay.</span>
                <span style={{ color: "var(--gold-light)", fontWeight: 600 }}>Accepts all UPI Apps (Google Pay, PhonePe, Paytm), Credit & Debit cards.</span>
              </div>

              <button 
                type="submit" 
                form="checkout-form"
                className="btn btn-primary w-full"
                disabled={loading}
              >
                {loading ? "Processing..." : `Pay ₹${formatPrice(totalAmount)}`}
              </button>
            </div>
          </div>
          
        </div>
      </div>
    </>
  );
}
