import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const generateFakePaintings = () => {
  const paintings = [];
  const adjectives = ["Golden", "Silent", "Vibrant", "Mystic", "Abstract", "Eternal", "Serene", "Celestial", "Royal", "Ancient", "Crimson", "Azure", "Velvet", "Whispering", "Luminous"];
  const nouns = ["Reverie", "Harmony", "Melody", "Echoes", "Whispers", "Journey", "Horizon", "Symphony", "Dream", "Spirit", "Vision", "Mirage", "Aura", "Canvas", "Dance"];
  const mediums = ["Oil on Canvas", "Acrylic on Canvas", "Watercolor on Paper", "Mixed Media on Canvas", "Charcoal on Paper"];
  const dimensions = ["12 x 12 inches", "24 x 36 inches", "30 x 40 inches", "36 x 48 inches", "40 x 40 inches", "48 x 60 inches"];

  for (let i = 0; i < 20; i++) {
    const name = `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${nouns[Math.floor(Math.random() * nouns.length)]}`;
    const price = Math.floor(Math.random() * (54000 - 1000 + 1)) + 1000;
    
    // Using picsum seed for random but consistent beautiful placeholder images for art
    const image = `https://picsum.photos/seed/artpiece${i + Date.now()}/800/800`;
    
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
  // First clear the old dummy products
  await prisma.product.deleteMany({});
  console.log("Cleared old products");

  const fakePaintings = generateFakePaintings();
  const result = await prisma.product.createMany({
    data: fakePaintings,
  });
  console.log(`Successfully seeded ${result.count} unique paintings with unique images!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
