import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const menuItems = [
  {
    id: "cold-coffee",
    name: "Cold Coffee",
    price: 150,
    category: "Beverages",
    description: "Classic chilled coffee blended with milk and ice cream.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "mojito",
    name: "Mojito",
    price: 149,
    category: "Beverages",
    description: "Refreshing mint and lime mocktail.",
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "adrak-chai",
    name: "Adrak Chai",
    price: 29,
    category: "Beverages",
    description: "Traditional Indian ginger tea.",
    image: "https://images.unsplash.com/photo-1576092762791-dd9e2220abd4?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "gulab-chai",
    name: "Gulab Chai",
    price: 39,
    category: "Beverages",
    description: "Aromatic rose flavored tea.",
    image: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "pizza",
    name: "Pizza",
    price: 199,
    category: "Main Course",
    description: "Wood-fired margherita pizza with fresh basil.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "burger",
    name: "Burger",
    price: 129,
    category: "Snacks",
    description: "Juicy veggie patty with fresh lettuce and cheese.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "garlic-bread",
    name: "Garlic Bread",
    price: 139,
    category: "Snacks",
    description: "Toasted French bread topped with garlic butter and herbs.",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "pasta",
    name: "Pasta",
    price: 149,
    category: "Main Course",
    description: "Creamy Alfredo pasta with bell peppers and olives.",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80"
  }
];

async function main() {
  console.log('Start seeding...');
  for (const item of menuItems) {
    const menuItem = await prisma.menuItem.upsert({
      where: { id: item.id },
      update: item,
      create: item,
    });
    console.log(`Created/Updated menu item with id: ${menuItem.id}`);
  }
  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
