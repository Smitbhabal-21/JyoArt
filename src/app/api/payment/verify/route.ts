import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import {
  sendOrderConfirmation,
  sendOrderNotificationToAdmin,
} from "@/lib/email";

// ─── POST /api/payment/verify ────────────────────────────────
// Verifies Razorpay payment signature using HMAC SHA256.
// On success: updates order payment status and sends confirmation emails.

const verifyPaymentSchema = z.object({
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
  orderId: z.string().min(1, "Internal order ID is required"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = verifyPaymentSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten() },
        { status: 400 }
      );
    }

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderId,
    } = result.data;

    // Verify signature: HMAC SHA256 of "razorpay_order_id|razorpay_payment_id"
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json(
        { error: "Payment verification failed — invalid signature" },
        { status: 400 }
      );
    }

    // Update the order with payment details
    const order = await prisma.order.update({
      where: { id: orderId },
      data: {
        razorpayOrderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
        paymentStatus: "paid",
      },
    });

    // Parse items for email
    const items = JSON.parse(order.items) as Array<{
      productId: string;
      name: string;
      price: number;
      quantity: number;
    }>;

    // Send emails (fire-and-forget so they don't block the response)
    Promise.allSettled([
      sendOrderConfirmation(order, items),
      sendOrderNotificationToAdmin(order, items),
    ]).catch((err) => console.error("Email sending error:", err));

    return NextResponse.json({
      message: "Payment verified successfully",
      order,
    });
  } catch (error) {
    console.error("POST /api/payment/verify error:", error);
    return NextResponse.json(
      { error: "Payment verification failed" },
      { status: 500 }
    );
  }
}
