import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const size = formData.get("size") as string;
    const details = formData.get("details") as string;
    const file = formData.get("image") as File | null;

    if (!name || !email || !size) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "jyotibhabal@gmail.com";

    let attachments = [];

    if (file && file.size > 0) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      
      attachments.push({
        filename: file.name,
        content: buffer,
        contentType: file.type,
      });
    }

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
        <div style="background-color: #1a1a1a; color: #c9a84c; padding: 20px; text-align: center;">
          <h2 style="margin: 0;">🎨 New Custom Quote Request</h2>
        </div>
        <div style="padding: 20px; background-color: #f9f9f9;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; width: 100px; color: #666;"><strong>From:</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; color: #666;"><strong>Email:</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;"><a href="mailto:${email}" style="color: #0047AB;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #eee; color: #666;"><strong>Desired Size:</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #eee;">${size}</td>
            </tr>
          </table>
          
          <div style="margin-top: 20px;">
            <p style="color: #666; margin-bottom: 5px;"><strong>Details/Description:</strong></p>
            <div style="background-color: #fff; padding: 15px; border: 1px solid #eee; border-radius: 4px; white-space: pre-wrap; line-height: 1.6;">
              ${details || "No additional details provided."}
            </div>
          </div>
          
          ${file && file.size > 0 ? `<p style="margin-top: 20px; color: #28a745; font-weight: bold;">📎 An image has been attached to this email.</p>` : ''}
        </div>
        <div style="background-color: #1a1a1a; color: #888; padding: 15px; text-align: center; font-size: 12px;">
          Reply directly to this email to contact the customer.
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"JyoArt Quotes" <${process.env.SMTP_EMAIL}>`,
      to: ADMIN_EMAIL,
      replyTo: email,
      subject: `Custom Painting Quote: ${size} — from ${name}`,
      html: htmlContent,
      attachments: attachments,
    });

    return NextResponse.json({ success: true, message: "Quote request sent successfully" });
  } catch (error) {
    console.error("Error processing quote request:", error);
    return NextResponse.json({ error: "Failed to process quote request" }, { status: 500 });
  }
}
