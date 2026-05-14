import type { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Caja de Regalo Premium',
    description: 'Una elegante caja de regalo con productos seleccionados especialmente para esa persona especial. Incluye detalles únicos que hacen de este regalo una experiencia memorable.',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&h=400&fit=crop',
    category: 'Cajas',
  },
  {
    id: '2',
    name: 'Ramo de Flores Artesanal',
    description: 'Hermoso ramo de flores frescas seleccionadas a mano, arreglos con colores vibrantes y texturas que reflejan amor y dedicación en cada detalle.',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=400&h=400&fit=crop',
    category: 'Flores',
  },
  {
    id: '3',
    name: 'Set de Velas Aromáticas',
    description: 'Set de velas artesanales con aceites esenciales naturales. Distintos aromas para crear la atmósfera perfecta en cualquier ocasión especial.',
    price: 28.50,
    image: 'https://images.unsplash.com/photo-1602607432621-d53c1742f38c?w=400&h=400&fit=crop',
    category: 'Decoración',
  },
  {
    id: '4',
    name: 'Chocolates Finos',
    description: 'Selección de chocolates artesanales de alta calidad. Una delicia para los sentidos que hace perfecto cualquier momento de celebración.',
    price: 22.00,
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop',
    category: 'Gourmet',
  },
  {
    id: '5',
    name: 'Kit de Spa Relax',
    description: 'Todo lo necesario para un momento de relax y autocuidado. Incluye productos naturales para una experiencia spa en casa.',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=400&h=400&fit=crop',
    category: 'Bienestar',
  },
  {
    id: '6',
    name: 'Biblioteca de Recuerdos',
    description: 'Álbum fotográfico elegante para guardar los momentos más preciados. Diseño sofisticado con páginas de alta calidad.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=400&h=400&fit=crop',
    category: 'Álbumes',
  },
];