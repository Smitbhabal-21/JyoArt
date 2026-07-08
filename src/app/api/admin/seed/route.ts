import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";

// ─── POST /api/admin/seed ────────────────────────────────────
// Seeds the database with sample artworks and creates the admin user.
// Only works if no admin exists yet (prevents re-seeding).

export async function POST() {
  try {
    // Guard: only seed if no admin exists
    const existingAdmin = await prisma.admin.findFirst();
    if (existingAdmin) {
      return NextResponse.json(
        { error: "Database already seeded — admin user exists" },
        { status: 400 }
      );
    }

    // ── Create Admin ──────────────────────────────────────────
    const passwordHash = await hashPassword("admin123");
    const admin = await prisma.admin.create({
      data: {
        email: "jyotibhabal@gmail.com",
        passwordHash,
        name: "Dr. Jyoti Bhabal",
      },
    });

    // ── Seed Products ─────────────────────────────────────────
    const products = await prisma.product.createMany({
      data: [
        {
          name: "Golden Reverie",
          description:
            "A luminous exploration of light and shadow, this oil painting captures a dreamlike landscape bathed in golden hues. The rich impasto technique brings depth and texture, inviting the viewer into a world of serene contemplation. Each brushstroke echoes the warmth of a setting sun over tranquil waters.",
          price: 45000,
          category: "PAINTING",
          images: JSON.stringify(["/images/art/painting1.png"]),
          medium: "Oil on Canvas",
          dimensions: "36 x 48 inches",
          isAvailable: true,
          isFeatured: true,
        },
        {
          name: "Sacred Lotus",
          description:
            "Delicate watercolor washes bring this sacred lotus to life, its petals unfolding in soft pinks and whites against a misty pond. The piece embodies purity and spiritual awakening, rendered with masterful control of the medium. A meditation on nature's quiet beauty and the divine within the everyday.",
          price: 18500,
          category: "PAINTING",
          images: JSON.stringify(["/images/art/painting2.png"]),
          medium: "Watercolor on Paper",
          dimensions: "18 x 24 inches",
          isAvailable: true,
          isFeatured: true,
        },
        {
          name: "Himalayan Sunset",
          description:
            "Majestic peaks pierce through clouds painted in vivid oranges, purples, and golds in this expansive oil canvas. The dramatic interplay of light across the Himalayan range evokes awe and reverence for nature's grandeur. This large-format work commands attention and transforms any space into a window to the mountains.",
          price: 65000,
          category: "PAINTING",
          images: JSON.stringify(["/images/art/painting3.png"]),
          medium: "Oil on Canvas",
          dimensions: "40 x 40 inches",
          isAvailable: true,
          isFeatured: true,
        },
        {
          name: "Celestial Peacock",
          description:
            "Vibrant acrylics bring this celestial peacock to radiant life, its plumage rendered in iridescent blues, greens, and golds against a deep indigo sky. The intricate feather details showcase hours of meticulous brushwork. This piece celebrates India's national bird as a symbol of grace, beauty, and cosmic wonder.",
          price: 35000,
          category: "PAINTING",
          images: JSON.stringify(["/images/art/painting4.png"]),
          medium: "Acrylic on Canvas",
          dimensions: "30 x 40 inches",
          isAvailable: true,
          isFeatured: false,
        },
        {
          name: "Abstract Harmony",
          description:
            "A small yet powerful exploration of geometric shapes and vibrant color theory. This miniature canvas packs an emotional punch through its dynamic composition of reds, yellows, and deep blues. Perfect for an intimate study or a bright accent piece in a modern living space.",
          price: 12500,
          category: "PAINTING",
          images: JSON.stringify(["/images/art/painting1.png"]),
          medium: "Acrylic on Canvas",
          dimensions: "12 x 12 inches",
          isAvailable: true,
          isFeatured: true,
        },
        {
          name: "Monsoon Melodies",
          description:
            "This medium-sized watercolor perfectly captures the mood of a rainy evening in a bustling Indian street. The soft blurring of lights and reflections on the wet pavement demonstrate exceptional control over the fluid medium. A nostalgic and atmospheric piece.",
          price: 28000,
          category: "PAINTING",
          images: JSON.stringify(["/images/art/painting2.png"]),
          medium: "Watercolor on Paper",
          dimensions: "24 x 36 inches",
          isAvailable: true,
          isFeatured: false,
        },
      ],
    });

    return NextResponse.json(
      {
        message: "Database seeded successfully",
        admin: { id: admin.id, email: admin.email, name: admin.name },
        productsCreated: products.count,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/seed error:", error);
    return NextResponse.json(
      { error: "Failed to seed database" },
      { status: 500 }
    );
  }
}
