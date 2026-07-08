"use client";

import React, { useState } from "react";

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<"general" | "custom">("general");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  
  const [quoteData, setQuoteData] = useState({
    name: "",
    email: "",
    size: "24 x 36 inches",
    details: ""
  });
  const [quoteFile, setQuoteFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [toast, setToast] = useState<{ show: boolean, message: string, type: "success" | "error" }>({
    show: false,
    message: "",
    type: "success"
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleQuoteChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setQuoteData({ ...quoteData, [e.target.name]: e.target.value });
  };

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 4000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        showToast("Message sent successfully. We will get back to you soon.", "success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        let errorMsg = data.error || "Failed to send message";
        if (data.details && data.details.fieldErrors) {
           const firstField = Object.keys(data.details.fieldErrors)[0];
           if (firstField && data.details.fieldErrors[firstField].length > 0) {
              errorMsg = data.details.fieldErrors[firstField][0];
           }
        }
        showToast(errorMsg, "error");
      }
    } catch (err) {
      showToast("An unexpected error occurred", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteLoading(true);

    try {
      const data = new FormData();
      data.append("name", quoteData.name);
      data.append("email", quoteData.email);
      data.append("size", quoteData.size);
      data.append("details", quoteData.details);
      if (quoteFile) {
        data.append("image", quoteFile);
      }

      const res = await fetch("/api/quote", {
        method: "POST",
        body: data, // fetch handles multipart/form-data boundary automatically
      });

      const resData = await res.json();

      if (res.ok) {
        showToast("Custom quote request sent successfully!", "success");
        setQuoteData({ name: "", email: "", size: "24 x 36 inches", details: "" });
        setQuoteFile(null);
      } else {
        showToast(resData.error || "Failed to send quote request", "error");
      }
    } catch (err) {
      showToast("An unexpected error occurred", "error");
    } finally {
      setQuoteLoading(false);
    }
  };

  return (
    <>
      <div className="container" style={{ paddingTop: "calc(var(--navbar-height) + var(--space-3xl))", minHeight: "100vh", paddingBottom: "var(--space-4xl)" }}>
        <div className="section-header text-center" style={{ marginBottom: "var(--space-4xl)" }}>
          <p className="section-subtitle">Get In Touch</p>
          <h2>Contact <span className="heading-accent">Us</span></h2>
          <div className="divider" />
          <p>Whether you have a question about an artwork, a commission request, or just want to say hello, we'd love to hear from you.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-column animate-fade-in">
            <div className="contact-info-card">
              <div className="contact-info-icon">✉</div>
              <div>
                <div className="contact-info-label">Email</div>
                <div className="contact-info-value">
                  <a href="mailto:jyotibhabal@gmail.com" style={{ color: "var(--text-primary)" }}>jyotibhabal@gmail.com</a>
                </div>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">☎</div>
              <div>
                <div className="contact-info-label">Phone</div>
                <div className="contact-info-value">
                  <a href="tel:+919869225905" style={{ color: "var(--text-primary)" }}>+91 9869225905</a>
                </div>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">📍</div>
              <div>
                <div className="contact-info-label">Location</div>
                <div className="contact-info-value">
                  SNDT Women's University<br/>Mumbai 400020, India
                </div>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">🎓</div>
              <div>
                <div className="contact-info-label">Academic Profiles</div>
                <div className="contact-info-value" style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "8px" }}>
                  <a href="https://scholar.google.com/citations?user=u5PoNvsAAAAJ" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    Google Scholar ↗
                  </a>
                  <a href="https://orcid.org/0000-0002-0170-5040" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    ORCID ↗
                  </a>
                  <span className="text-muted" style={{ fontSize: "0.85rem" }}>Vidwan-ID: 253588</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-column animate-fade-in animate-delay-2">
            <div className="glass-card">
              <div className="tabs-container">
                <button 
                  className={`tab-btn ${activeTab === "general" ? "active" : ""}`}
                  onClick={() => setActiveTab("general")}
                >
                  General Inquiry
                </button>
                <button 
                  className={`tab-btn ${activeTab === "custom" ? "active" : ""}`}
                  onClick={() => setActiveTab("custom")}
                >
                  Custom Commission
                </button>
              </div>

              {activeTab === "general" ? (
                <form onSubmit={handleSubmit} className="animate-fade-in">
                  <h3 className="checkout-section-title" style={{ marginTop: 0 }}>Send a Message</h3>
                  <div className="form-group">
                    <label className="form-label">Name</label>
                    <input type="text" name="name" className="form-input" value={formData.name} onChange={handleInputChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input type="email" name="email" className="form-input" value={formData.email} onChange={handleInputChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <input type="text" name="subject" className="form-input" value={formData.subject} onChange={handleInputChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea name="message" className="form-textarea" value={formData.message} onChange={handleInputChange} required></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary w-full" disabled={loading} style={{ padding: "18px", fontSize: "1rem", letterSpacing: "0.15em", marginTop: "var(--space-md)" }}>
                    {loading ? "SENDING..." : "SEND MESSAGE"}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleQuoteSubmit} className="animate-fade-in">
                  <h3 className="checkout-section-title" style={{ marginTop: 0 }}>Request a Custom Painting</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Name</label>
                      <input type="text" name="name" className="form-input" value={quoteData.name} onChange={handleQuoteChange} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input type="email" name="email" className="form-input" value={quoteData.email} onChange={handleQuoteChange} required />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Desired Size</label>
                      <select name="size" className="form-input" value={quoteData.size} onChange={handleQuoteChange}>
                        <option value="12 x 12 inches">12 x 12 inches</option>
                        <option value="24 x 36 inches">24 x 36 inches</option>
                        <option value="30 x 40 inches">30 x 40 inches</option>
                        <option value="36 x 48 inches">36 x 48 inches</option>
                        <option value="48 x 60 inches">48 x 60 inches</option>
                        <option value="Custom Size">Other (Specify in details)</option>
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Reference Image (Optional)</label>
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="form-input" 
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            setQuoteFile(e.target.files[0]);
                          }
                        }} 
                        style={{ 
                          padding: "12px 16px", 
                          cursor: "pointer" 
                        }} 
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Details & Inspiration</label>
                    <textarea name="details" className="form-textarea" placeholder="Describe your vision, preferred colors, or any specific requirements for your custom masterpiece..." value={quoteData.details} onChange={handleQuoteChange} required></textarea>
                  </div>
                  
                  <button type="submit" className="btn btn-primary w-full" disabled={quoteLoading} style={{ padding: "18px", fontSize: "1rem", letterSpacing: "0.15em", marginTop: "var(--space-md)" }}>
                    {quoteLoading ? "SUBMITTING REQUEST..." : "REQUEST CUSTOM QUOTE"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={`toast toast-${toast.type} ${toast.show ? 'show' : ''}`}>
        {toast.message}
      </div>
    </>
  );
}
