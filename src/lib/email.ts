import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD,
  },
});

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "jyotibhabal@gmail.com";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

// ─── Shared Styles ────────────────────────────────────────────

const emailWrapper = (content: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0; padding:0; background-color:#0a0a0a; font-family:'Georgia','Times New Roman',serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0a0a0a;">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color:#1a1a1a; border:1px solid #c9a84c; border-radius:8px; overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#1a1a1a 0%,#2d2318 100%); padding:30px 40px; text-align:center; border-bottom:2px solid #c9a84c;">
              <h1 style="margin:0; color:#c9a84c; font-size:28px; font-weight:normal; letter-spacing:3px;">
                <span style="color: #c9a84c;">JYOART COMPANY</span>
              </h1>
              <p style="margin:5px 0 0; color:#a0926b; font-size:12px; letter-spacing:2px; text-transform:uppercase;">
                Elevating Spaces with Timeless Artistry
              </p>
            </td>
          </tr>
          <!-- Content -->
          <tr>
            <td style="padding:30px 40px; color:#e0d6c8;">
              ${content}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background-color:#111; padding:20px 40px; text-align:center; border-top:1px solid #333;">
              <p style="margin:0; color:#777; font-size:12px;">
                &copy; ${new Date().getFullYear()} JyoArt &bull;
                <a href="${APP_URL}" style="color:#c9a84c; text-decoration:none;">Visit our gallery</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

// ─── Formatting Helpers ───────────────────────────────────────

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

interface OrderData {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  totalAmount: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: Date;
}

interface ContactData {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: Date;
}

function buildItemsTable(items: OrderItem[]): string {
  const rows = items
    .map(
      (item) => `
    <tr>
      <td style="padding:10px 12px; border-bottom:1px solid #333; color:#e0d6c8;">${item.name}</td>
      <td style="padding:10px 12px; border-bottom:1px solid #333; color:#e0d6c8; text-align:center;">${item.quantity}</td>
      <td style="padding:10px 12px; border-bottom:1px solid #333; color:#c9a84c; text-align:right;">${formatCurrency(item.price)}</td>
    </tr>`
    )
    .join("");

  return `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0; border:1px solid #333; border-radius:4px; overflow:hidden;">
    <thead>
      <tr style="background-color:#2d2318;">
        <th style="padding:10px 12px; text-align:left; color:#c9a84c; font-weight:normal; font-size:13px; text-transform:uppercase; letter-spacing:1px;">Artwork</th>
        <th style="padding:10px 12px; text-align:center; color:#c9a84c; font-weight:normal; font-size:13px; text-transform:uppercase; letter-spacing:1px;">Qty</th>
        <th style="padding:10px 12px; text-align:right; color:#c9a84c; font-weight:normal; font-size:13px; text-transform:uppercase; letter-spacing:1px;">Price</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>`;
}

// ─── Email Senders ────────────────────────────────────────────

/**
 * Send an order confirmation email to the customer.
 */
export async function sendOrderConfirmation(
  order: OrderData,
  items: OrderItem[]
): Promise<void> {
  const content = `
    <h2 style="margin:0 0 20px; color:#c9a84c; font-size:22px; font-weight:normal;">
      Thank You for Your Order
    </h2>
    <p style="margin:0 0 10px; line-height:1.7; color:#ccc;">
      Dear ${order.customerName},
    </p>
    <p style="margin:0 0 20px; line-height:1.7; color:#ccc;">
      We're delighted that you've chosen JyoArt. Your order has been received
      and is being processed with care.
    </p>

    <div style="background-color:#222; border-radius:4px; padding:15px 20px; margin:0 0 20px;">
      <p style="margin:0 0 5px; font-size:13px; color:#999; text-transform:uppercase; letter-spacing:1px;">Order ID</p>
      <p style="margin:0; font-size:16px; color:#c9a84c; font-family:monospace;">${order.id}</p>
    </div>

    ${buildItemsTable(items)}

    <div style="text-align:right; margin:0 0 25px;">
      <span style="font-size:13px; color:#999; text-transform:uppercase; letter-spacing:1px;">Total&nbsp;&nbsp;</span>
      <span style="font-size:20px; color:#c9a84c; font-weight:bold;">${formatCurrency(order.totalAmount)}</span>
    </div>

    <div style="background-color:#222; border-radius:4px; padding:15px 20px; margin:0 0 20px;">
      <p style="margin:0 0 5px; font-size:13px; color:#999; text-transform:uppercase; letter-spacing:1px;">Shipping Address</p>
      <p style="margin:0; line-height:1.6; color:#ccc;">${order.shippingAddress.replace(/\n/g, "<br/>")}</p>
    </div>

    <p style="margin:0; line-height:1.7; color:#999; font-size:14px;">
      If you have any questions, reply to this email and we'll be happy to help.
    </p>
  `;

  await transporter.sendMail({
    from: `"JyoArt" <${process.env.SMTP_EMAIL}>`,
    to: order.customerEmail,
    subject: `Order Confirmed — ${order.id}`,
    html: emailWrapper(content),
  });
}

/**
 * Notify the admin (Dr. Bhabal) about a new order.
 */
export async function sendOrderNotificationToAdmin(
  order: OrderData,
  items: OrderItem[]
): Promise<void> {
  const content = `
    <h2 style="margin:0 0 20px; color:#c9a84c; font-size:22px; font-weight:normal;">
      🎨 New Order Received
    </h2>

    <div style="background-color:#222; border-radius:4px; padding:15px 20px; margin:0 0 20px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td style="padding:4px 0; color:#999; font-size:13px; width:130px;">Order ID</td>
          <td style="padding:4px 0; color:#c9a84c; font-family:monospace;">${order.id}</td>
        </tr>
        <tr>
          <td style="padding:4px 0; color:#999; font-size:13px;">Customer</td>
          <td style="padding:4px 0; color:#e0d6c8;">${order.customerName}</td>
        </tr>
        <tr>
          <td style="padding:4px 0; color:#999; font-size:13px;">Email</td>
          <td style="padding:4px 0; color:#e0d6c8;">
            <a href="mailto:${order.customerEmail}" style="color:#c9a84c; text-decoration:none;">${order.customerEmail}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:4px 0; color:#999; font-size:13px;">Phone</td>
          <td style="padding:4px 0; color:#e0d6c8;">${order.customerPhone}</td>
        </tr>
        <tr>
          <td style="padding:4px 0; color:#999; font-size:13px;">Payment</td>
          <td style="padding:4px 0; color:${order.paymentStatus === "paid" ? "#4ade80" : "#facc15"};">${order.paymentStatus.toUpperCase()}</td>
        </tr>
      </table>
    </div>

    ${buildItemsTable(items)}

    <div style="text-align:right; margin:0 0 25px;">
      <span style="font-size:13px; color:#999; text-transform:uppercase; letter-spacing:1px;">Total&nbsp;&nbsp;</span>
      <span style="font-size:20px; color:#c9a84c; font-weight:bold;">${formatCurrency(order.totalAmount)}</span>
    </div>

    <div style="background-color:#222; border-radius:4px; padding:15px 20px;">
      <p style="margin:0 0 5px; font-size:13px; color:#999; text-transform:uppercase; letter-spacing:1px;">Shipping Address</p>
      <p style="margin:0; line-height:1.6; color:#ccc;">${order.shippingAddress.replace(/\n/g, "<br/>")}</p>
    </div>
  `;

  await transporter.sendMail({
    from: `"JyoArt" <${process.env.SMTP_EMAIL}>`,
    to: ADMIN_EMAIL,
    subject: `New Order — ${formatCurrency(order.totalAmount)} from ${order.customerName}`,
    html: emailWrapper(content),
  });
}

/**
 * Notify the admin about a new contact form submission.
 * Sets Reply-To to the sender's email so Dr. Bhabal can reply directly.
 */
export async function sendContactNotification(
  contact: ContactData
): Promise<void> {
  const content = `
    <h2 style="margin:0 0 20px; color:#c9a84c; font-size:22px; font-weight:normal;">
      ✉️ New Contact Message
    </h2>

    <div style="background-color:#222; border-radius:4px; padding:15px 20px; margin:0 0 20px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td style="padding:4px 0; color:#999; font-size:13px; width:100px;">From</td>
          <td style="padding:4px 0; color:#e0d6c8;">${contact.name}</td>
        </tr>
        <tr>
          <td style="padding:4px 0; color:#999; font-size:13px;">Email</td>
          <td style="padding:4px 0; color:#e0d6c8;">
            <a href="mailto:${contact.email}" style="color:#c9a84c; text-decoration:none;">${contact.email}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:4px 0; color:#999; font-size:13px;">Subject</td>
          <td style="padding:4px 0; color:#e0d6c8;">${contact.subject}</td>
        </tr>
        <tr>
          <td style="padding:4px 0; color:#999; font-size:13px;">Date</td>
          <td style="padding:4px 0; color:#e0d6c8;">${new Date(contact.createdAt).toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short" })}</td>
        </tr>
      </table>
    </div>

    <div style="background-color:#222; border-radius:4px; padding:20px; margin:0 0 20px;">
      <p style="margin:0 0 8px; font-size:13px; color:#999; text-transform:uppercase; letter-spacing:1px;">Message</p>
      <p style="margin:0; line-height:1.8; color:#e0d6c8; white-space:pre-wrap;">${contact.message}</p>
    </div>

    <p style="margin:0; color:#999; font-size:13px;">
      Simply reply to this email to respond directly to ${contact.name}.
    </p>
  `;

  await transporter.sendMail({
    from: `"JyoArt" <${process.env.SMTP_EMAIL}>`,
    to: ADMIN_EMAIL,
    replyTo: contact.email,
    subject: `Contact: ${contact.subject} — from ${contact.name}`,
    html: emailWrapper(content),
  });
}
