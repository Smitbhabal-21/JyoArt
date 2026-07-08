"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="success-container animate-fade-in">
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <div className="success-icon">✓</div>
        <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "3rem", marginBottom: "var(--space-md)" }}>
          Order Placed Successfully!
        </h1>
        <p className="text-muted" style={{ fontSize: "1.1rem", marginBottom: "var(--space-2xl)" }}>
          Thank you for your purchase. Your payment has been securely processed and you will receive a confirmation email shortly.
        </p>
        
        {orderId && (
          <div className="glass-card mb-3" style={{ padding: "var(--space-xl)", textAlign: "center" }}>
            <p className="text-muted" style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "var(--space-xs)" }}>
              Order Reference ID
            </p>
            <p style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", color: "var(--gold-light)" }}>
              {orderId}
            </p>
          </div>
        )}
        
        <div style={{ display: "flex", gap: "var(--space-md)", justifyContent: "center" }}>
          <Link href="/gallery" className="btn btn-primary">
            Continue Shopping
          </Link>
          <Link href="/" className="btn btn-outline">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <div style={{ paddingTop: "var(--navbar-height)", minHeight: "100vh" }}>
      <Suspense fallback={<div className="text-center mt-3">Loading...</div>}>
        <OrderSuccessContent />
      </Suspense>
    </div>
  );
}
