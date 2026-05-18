import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const baseProducts = [
  {
    name: 'Caja de Regalo Premium',
    description: 'Una elegante caja de regalo con productos seleccionados especialmente para esa persona especial.',
    price: 49000,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&h=400&fit=crop',
    category: 'Cajas',
  },
  {
    name: 'Caja Sorpresa Deluxe',
    description: 'Caja llena de sorpresas cuidadosamente seleccionada. Perfecta para celebrar momentos especiales.',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=400&h=400&fit=crop',
    category: 'Cajas',
  },
  {
    name: 'Caja de Chocolates Artesanales',
    description: 'Selección de chocolates artesanales elaborados con los mejores ingredientes.',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop',
    category: 'Cajas',
  },
  {
    name: 'Ramo de Rosas Rojas',
    description: 'Hermoso ramo de rosas rojas frescas, símbolo de amor y pasión.',
    price: 55000,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=400&fit=crop',
    category: 'Ramos de Flores',
  },
  {
    name: 'Ramo Mixto de Primavera',
    description: 'Vibrante ramo que combina variedad de flores de temporada.',
    price: 42000,
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=400&h=400&fit=crop',
    category: 'Ramos de Flores',
  },
  {
    name: 'Ramo de Girasoles',
    description: 'Alegre ramo de girasoles que iluminan con su brillo y vitalidad.',
    price: 48000,
    image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=400&h=400&fit=crop',
    category: 'Ramos de Flores',
  },
  {
    name: 'Oso de Peluche Grande',
    description: 'Suave oso de peluche de alta calidad, perfecto para abrazar.',
    price: 38000,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    category: 'Peluches',
  },
  {
    name: 'Conejito de Peluche Suave',
    description: 'Adorable conejito de peluche con orejas suaves y expresión tierna.',
    price: 28000,
    image: 'https://images.unsplash.com/photo-1559253664-ca249d4608c6?w=400&h=400&fit=crop',
    category: 'Peluches',
  },
  {
    name: 'Set de Peluches Románticos',
    description: 'Hermoso set de peluches en forma de corazón, perfecto para expresar amor.',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1606567595334-d39972c85dfd?w=400&h=400&fit=crop',
    category: 'Peluches',
  },
  {
    name: 'Caja Personalizada con Fotos',
    description: 'Caja de regalo completamente personalizada con tus fotos y mensajes especiales.',
    price: 75000,
    image: 'https://images.unsplash.com/photo-1517263904808-5dc91e3e7044?w=400&h=400&fit=crop',
    category: 'Personalizados',
  },
  {
    name: 'Kit de Decoración Especial',
    description: 'Todo lo necesario para crear una experiencia de regalo única.',
    price: 52000,
    image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=400&h=400&fit=crop',
    category: 'Personalizados',
  },
  {
    name: 'Certificado de Experiencia Única',
    description: 'Regalo experiencial que ofrece una aventura única e inolvidable.',
    price: 150000,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=400&fit=crop',
    category: 'Personalizados',
  },
];

const variations = [
  'Clásica', 'Premium', 'Especial', 'Exclusive', 'Deluxe', 'Oro', 'Plata', 'Diamante',
  'Rosa', 'Celestial', 'Mágica', 'Enchanting', 'Elegante', 'Fancy', 'VIP', 'Única',
];

const images = [
  'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1559253664-ca249d4608c6?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1606567595334-d39972c85dfd?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1517263904808-5dc91e3e7044?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=400&h=400&fit=crop',
];

function generateProducts() {
  const products: typeof baseProducts[number][] = [];
  let id = 0;

  for (const base of baseProducts) {
    for (const variation of variations) {
      if (id >= 200) break;

      const priceVariation = Math.floor(Math.random() * 20000) - 5000;
      const newPrice = Math.max(15000, base.price + priceVariation);
      const img = images[id % images.length];

      products.push({
        ...base,
        name: `${base.name} ${variation}`,
        price: newPrice,
        image: img,
      });
      id++;
    }
    if (id >= 200) break;
  }

  return products.slice(0, 200);
}

async function main() {
  console.log('Creando usuario admin...');
  const hashedPassword = await bcrypt.hash('Gozzo2024!', 10);
  await prisma.user.upsert({
    where: { email: 'admin@gozzo.com' },
    update: {},
    create: {
      email: 'admin@gozzo.com',
      password: hashedPassword,
      name: 'Administrador',
    },
  });
  console.log('Usuario admin creado: admin@gozzo.com / Gozzo2024!');

  console.log('Generando productos...');
  const products = generateProducts();

  await prisma.product.createMany({
    data: products,
    skipDuplicates: true,
  });

  console.log(`Seed completado: ${products.length} productos creados!`);
}

main()
  .catch((e) => {
    console.error('Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });