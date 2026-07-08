import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const generateFakePaintings = () => {
  const paintings = [];
  const images = ["/images/art/painting1.png", "/images/art/painting2.png", "/images/art/painting3.png", "/images/art/painting4.png"];
  const adjectives = ["Golden", "Silent", "Vibrant", "Mystic", "Abstract", "Eternal", "Serene", "Celestial", "Royal", "Ancient"];
  const nouns = ["Reverie", "Harmony", "Melody", "Echoes", "Whispers", "Journey", "Horizon", "Symphony", "Dream", "Spirit"];
  const mediums = ["Oil on Canvas", "Acrylic on Canvas", "Watercolor on Paper", "Mixed Media on Canvas"];
  const dimensions = ["12 x 12 inches", "24 x 36 inches", "30 x 40 inches", "36 x 48 inches", "40 x 40 inches"];

  for (let i = 0; i < 20; i++) {
    const name = `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${nouns[Math.floor(Math.random() * nouns.length)]}`;
    const price = Math.floor(Math.random() * 80000) + 10000;
    const image = images[i % images.length];
    const medium = mediums[Math.floor(Math.random() * mediums.length)];
    const dimension = dimensions[Math.floor(Math.random() * dimensions.length)];
    
    paintings.push({
      name,
      description: `This is a beautiful ${medium.toLowerCase()} artwork titled "${name}". It measures ${dimension} and features a stunning blend of colors and textures that will elevate any modern living space. Original and one of a kind.`,
      price,
      category: "PAINTING",
      images: JSON.stringify([image]),
      medium,
      dimensions: dimension,
      isAvailable: true,
      isFeatured: i < 3 // Make first 3 featured
    });
  }
  return paintings;
};

async function main() {
  const fakePaintings = generateFakePaintings();
  const result = await prisma.product.createMany({
    data: fakePaintings,
  });
  console.log(`Successfully seeded ${result.count} paintings!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
