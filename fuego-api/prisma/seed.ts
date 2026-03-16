import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const proteins = [
  { id: "grilled-chicken", name: "Grilled Chicken", extraPrice: 0 },
  { id: "carne-asada", name: "Carne Asada", extraPrice: 150 },
  { id: "al-pastor", name: "Al Pastor Pork", extraPrice: 0 },
  { id: "carnitas", name: "Carnitas", extraPrice: 0 },
  { id: "tofu", name: "Tofu (Vegetarian)", extraPrice: 0 },
];

const toppings = [
  { id: "guacamole", name: "Guacamole", extraPrice: 150 },
  { id: "sour-cream", name: "Sour Cream", extraPrice: 50 },
  { id: "pico-de-gallo", name: "Pico de Gallo", extraPrice: 0 },
  { id: "shredded-cheese", name: "Shredded Cheese", extraPrice: 75 },
  { id: "jalapenos", name: "Jalapeños", extraPrice: 0 },
  { id: "black-beans", name: "Black Beans", extraPrice: 0 },
  { id: "corn", name: "Corn", extraPrice: 0 },
  { id: "cilantro", name: "Cilantro", extraPrice: 0 },
  { id: "onions", name: "Onions", extraPrice: 0 },
];

const salsas = [
  {
    id: "salsa-verde",
    name: "Salsa Verde",
    spiceLevel: "mild",
    extraPrice: 0,
  },
  {
    id: "chipotle",
    name: "Chipotle Salsa",
    spiceLevel: "medium",
    extraPrice: 0,
  },
  {
    id: "habanero",
    name: "Habanero Salsa",
    spiceLevel: "hot",
    extraPrice: 0,
  },
  {
    id: "salsa-roja",
    name: "Salsa Roja",
    spiceLevel: "extra-hot",
    extraPrice: 0,
  },
];

const products = [
  {
    slug: "street-tacos",
    name: "Street Tacos",
    description:
      "Three classic street-style corn tortilla tacos topped with fresh cilantro, diced white onion, and a squeeze of lime.",
    basePrice: 999,
    imageUrl: "",
    category: "Tacos",
    available: false,
    proteins: proteins,
    toppings: toppings,
    salsas: salsas,
  },
  {
    slug: "al-pastor-taco",
    name: "Al Pastor Taco",
    description:
      "Marinated pork slow-cooked on a vertical spit, served in warm corn tortillas with pineapple and fresh toppings.",
    basePrice: 1199,
    imageUrl: "",
    category: "Tacos",
    available: true,
    proteins: proteins,
    toppings: toppings,
    salsas: salsas,
  },
  {
    slug: "birria-taco",
    name: "Birria Taco",
    description:
      "Slow-braised beef dipped in rich consommé, pan-fried until crispy. Served with a side of consommé for dipping.",
    basePrice: 1399,
    imageUrl: "",
    category: "Tacos",
    available: true,
    proteins: proteins,
    toppings: toppings,
    salsas: salsas,
  },

  {
    slug: "classic-nachos",
    name: "Classic Nachos",
    description:
      "Crispy tortilla chips loaded with melted queso, refried beans, jalapeños, and sour cream.",
    basePrice: 1099,
    imageUrl: "",
    category: "Nachos",
    available: true,
    proteins: proteins,
    toppings: toppings,
    salsas: salsas,
  },
  {
    slug: "loaded-nachos",
    name: "Loaded Nachos",
    description:
      "Our ultimate nachos piled high with your choice of protein, black beans, corn, pico de gallo, guacamole, and queso.",
    basePrice: 1499,
    imageUrl: "",
    category: "Nachos",
    available: false,
    proteins: proteins,
    toppings: toppings,
    salsas: salsas,
  },
  {
    slug: "guacamole-nachos",
    name: "Guacamole Nachos",
    description:
      "Freshly made guacamole on top of seasoned tortilla chips with shredded cheese and pico de gallo.",
    basePrice: 1299,
    imageUrl: "",
    category: "Nachos",
    available: true,
    proteins: proteins,
    toppings: toppings,
    salsas: salsas,
  },

  {
    slug: "chicken-tinga-tostada",
    name: "Chicken Tinga Tostada",
    description:
      "Crispy flat tortilla topped with smoky chipotle chicken tinga, refried beans, and fresh garnishes.",
    basePrice: 899,
    imageUrl: "",
    category: "Tostadas",
    available: true,
    proteins: proteins,
    toppings: toppings,
    salsas: salsas,
  },
  {
    slug: "shrimp-tostada",
    name: "Shrimp Tostada",
    description:
      "Seasoned grilled shrimp on a crispy tostada with avocado, mango salsa, and pickled red onion.",
    basePrice: 1099,
    imageUrl: "",
    category: "Tostadas",
    available: true,
    proteins: proteins,
    toppings: toppings,
    salsas: salsas,
  },

  {
    slug: "green-enchiladas",
    name: "Green Enchiladas",
    description:
      "Corn tortillas filled with your choice of protein, smothered in tangy tomatillo salsa verde and melted cheese.",
    basePrice: 1299,
    imageUrl: "",
    category: "Enchiladas",
    available: true,
    proteins: proteins,
    toppings: toppings,
    salsas: salsas,
  },
  {
    slug: "red-enchiladas",
    name: "Red Enchiladas",
    description:
      "Corn tortillas filled with savory protein, covered in rich ancho chili red sauce and melted Oaxacan cheese.",
    basePrice: 1299,
    imageUrl: "",
    category: "Enchiladas",
    available: true,
    proteins: proteins,
    toppings: toppings,
    salsas: salsas,
  },

  {
    slug: "classic-burrito",
    name: "Classic Burrito",
    description:
      "A massive flour tortilla packed with rice, beans, your choice of protein, and all your favorite toppings.",
    basePrice: 1399,
    imageUrl: "",
    category: "Burritos",
    available: true,
    proteins: proteins,
    toppings: toppings,
    salsas: salsas,
  },
  {
    slug: "smothered-burrito",
    name: "Smothered Burrito",
    description:
      "Our classic burrito topped with smothered red or green chili sauce, melted cheese, and sour cream.",
    basePrice: 1599,
    imageUrl: "",
    category: "Burritos",
    available: false,
    proteins: proteins,
    toppings: toppings,
    salsas: salsas,
  },

  {
    slug: "cheese-quesadilla",
    name: "Cheese Quesadilla",
    description:
      "Large flour tortilla filled with a blend of melted Oaxacan and Chihuahua cheeses, griddled until golden.",
    basePrice: 999,
    imageUrl: "",
    category: "Quesadillas",
    available: true,
    proteins: proteins,
    toppings: toppings,
    salsas: salsas,
  },
  {
    slug: "mushroom-quesadilla",
    name: "Mushroom Quesadilla",
    description:
      "Sautéed mixed mushrooms with poblano peppers and melted cheese in a griddled flour tortilla. A vegetarian favorite.",
    basePrice: 1199,
    imageUrl: "",
    category: "Quesadillas",
    available: true,
    proteins: proteins,
    toppings: toppings,
    salsas: salsas,
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  const deleted = await prisma.product.deleteMany();
  console.log(`🗑️  Deleted ${deleted.count} existing products`);

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log(`✅ Seeded ${products.length} products`);

  const existingConfig = await prisma.pricingConfig.count();
  if (existingConfig === 0) {
    await prisma.pricingConfig.create({
      data: {
        taxRate: 0.1,
        serviceFee: 250,
      },
    });
    console.log("✅ Pricing config seeded");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
