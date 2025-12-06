export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory: string;
  images: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  badge?: 'NEW' | 'SALE' | 'LIMITED';
  rating: number;
  reviews: number;
  features: string[];
  materials: string;
  care: string;
}

export const products: Product[] = [
  {
    id: 'pro-court-tee-1',
    name: 'Pro Court Performance Tee',
    description: 'Camiseta técnica de alto rendimiento con tecnología de secado rápido y ventilación estratégica para máximo confort en la cancha.',
    price: 899,
    originalPrice: 1199,
    category: 'hombre',
    subcategory: 'camisetas',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800',
    ],
    colors: [
      { name: 'Negro', hex: '#0A0A0A' },
      { name: 'Naranja', hex: '#FF8B3D' },
      { name: 'Blanco', hex: '#FFFFFF' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    badge: 'SALE',
    rating: 4.8,
    reviews: 124,
    features: ['Secado rápido', 'Anti-olor', 'Protección UV 50+', 'Costuras planas'],
    materials: '92% Poliéster reciclado, 8% Elastano',
    care: 'Lavar a máquina a 30°C. No usar blanqueador. Secar a temperatura baja.',
  },
  {
    id: 'elite-shorts-1',
    name: 'Elite Performance Shorts',
    description: 'Shorts de competición con tecnología de compresión y bolsillos de seguridad para pelotas.',
    price: 1299,
    category: 'hombre',
    subcategory: 'shorts',
    images: [
      'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800',
    ],
    colors: [
      { name: 'Negro', hex: '#0A0A0A' },
      { name: 'Azul Marino', hex: '#1a1a2e' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'NEW',
    rating: 4.9,
    reviews: 89,
    features: ['Compresión ligera', 'Bolsillo para pelotas', 'Cintura ajustable', 'Transpirable'],
    materials: '88% Nylon, 12% Spandex',
    care: 'Lavar a máquina a 30°C. No usar secadora.',
  },
  {
    id: 'power-polo-1',
    name: 'Power Match Polo',
    description: 'Polo profesional con diseño aerodinámico y tejido antimicrobiano para partidos intensos.',
    price: 1499,
    category: 'hombre',
    subcategory: 'polos',
    images: [
      'https://images.unsplash.com/photo-1625910513413-5fc45b1c3b34?w=800',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800',
    ],
    colors: [
      { name: 'Blanco', hex: '#FFFFFF' },
      { name: 'Naranja', hex: '#FF8B3D' },
      { name: 'Negro', hex: '#0A0A0A' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.7,
    reviews: 67,
    features: ['Antimicrobiano', 'Cuello reforzado', 'Corte atlético', 'Quick-dry'],
    materials: '95% Poliéster, 5% Elastano',
    care: 'Lavar a máquina. Planchar a temperatura media.',
  },
  {
    id: 'court-dress-1',
    name: 'Court Queen Dress',
    description: 'Vestido de competición con shorts integrados y diseño femenino que combina estilo y rendimiento.',
    price: 1899,
    originalPrice: 2299,
    category: 'mujer',
    subcategory: 'vestidos',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800',
      'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=800',
    ],
    colors: [
      { name: 'Blanco', hex: '#FFFFFF' },
      { name: 'Coral', hex: '#FF6B6B' },
      { name: 'Negro', hex: '#0A0A0A' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'SALE',
    rating: 4.9,
    reviews: 156,
    features: ['Shorts integrados', 'Sujetador interior', 'Falda plisada', 'Bolsillo para pelota'],
    materials: '90% Poliéster, 10% Elastano',
    care: 'Lavar a mano o ciclo delicado. Secar en horizontal.',
  },
  {
    id: 'pro-tank-1',
    name: 'Pro Flex Tank',
    description: 'Tank top de alto rendimiento con espalda deportiva y máxima libertad de movimiento.',
    price: 799,
    category: 'mujer',
    subcategory: 'tops',
    images: [
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800',
      'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800',
    ],
    colors: [
      { name: 'Rosa', hex: '#FF69B4' },
      { name: 'Negro', hex: '#0A0A0A' },
      { name: 'Blanco', hex: '#FFFFFF' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    badge: 'NEW',
    rating: 4.6,
    reviews: 78,
    features: ['Espalda deportiva', 'Sin costuras', 'Ultra ligera', 'Secado rápido'],
    materials: '85% Nylon, 15% Spandex',
    care: 'Lavar a máquina a 30°C.',
  },
  {
    id: 'performance-legging-1',
    name: 'Performance Court Legging',
    description: 'Legging de compresión media con cintura alta y tecnología de soporte muscular.',
    price: 1399,
    category: 'mujer',
    subcategory: 'leggings',
    images: [
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800',
      'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800',
    ],
    colors: [
      { name: 'Negro', hex: '#0A0A0A' },
      { name: 'Gris', hex: '#666666' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.8,
    reviews: 203,
    features: ['Cintura alta', 'Compresión media', 'Bolsillo lateral', 'Anti-transparencia'],
    materials: '78% Nylon, 22% Lycra',
    care: 'Lavar a máquina en frío. No usar suavizante.',
  },
  {
    id: 'padel-jacket-1',
    name: 'Storm Shield Jacket',
    description: 'Chaqueta cortavientos ligera con capucha plegable, perfecta para entrenamientos en exterior.',
    price: 1999,
    category: 'hombre',
    subcategory: 'chaquetas',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800',
      'https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=800',
    ],
    colors: [
      { name: 'Negro', hex: '#0A0A0A' },
      { name: 'Naranja', hex: '#FF8B3D' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    badge: 'LIMITED',
    rating: 4.7,
    reviews: 45,
    features: ['Cortavientos', 'Capucha plegable', 'Reflectante', 'Impermeable ligero'],
    materials: '100% Poliéster reciclado',
    care: 'Lavar a máquina. No usar secadora.',
  },
  {
    id: 'pro-skirt-1',
    name: 'Pro Match Skirt',
    description: 'Falda técnica con shorts integrados y diseño aerodinámico para máxima movilidad.',
    price: 1099,
    category: 'mujer',
    subcategory: 'faldas',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800',
      'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=800',
    ],
    colors: [
      { name: 'Blanco', hex: '#FFFFFF' },
      { name: 'Negro', hex: '#0A0A0A' },
      { name: 'Azul', hex: '#4DA8FF' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.8,
    reviews: 112,
    features: ['Shorts integrados', 'Pliegues de movimiento', 'Bolsillo para pelota', 'Quick-dry'],
    materials: '88% Poliéster, 12% Elastano',
    care: 'Lavar a máquina a 30°C.',
  },
];

export const collections = [
  {
    id: 'new-arrivals',
    name: 'Nuevos Lanzamientos',
    description: 'Lo último en tecnología deportiva',
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800',
    productCount: 24,
  },
  {
    id: 'best-sellers',
    name: 'Más Vendidos',
    description: 'Los favoritos de la comunidad',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800',
    productCount: 18,
  },
  {
    id: 'pro-line',
    name: 'Línea Pro',
    description: 'Equipamiento de competición',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800',
    productCount: 32,
  },
  {
    id: 'essentials',
    name: 'Esenciales',
    description: 'Básicos de alto rendimiento',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800',
    productCount: 45,
  },
];

export const testimonials = [
  {
    id: '1',
    name: 'Carlos Mendoza',
    role: 'Jugador Profesional',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    text: 'La calidad de la ropa es excepcional. Después de 6 meses de uso intensivo, las prendas siguen como nuevas.',
    rating: 5,
  },
  {
    id: '2',
    name: 'María García',
    role: 'Instructora de Pádel',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    text: 'El vestido Court Queen es mi favorito. Combina estilo y funcionalidad perfectamente.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Roberto Sánchez',
    role: 'Jugador Amateur',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
    text: 'Los shorts Elite son increíbles. El bolsillo para pelotas es un game-changer.',
    rating: 5,
  },
  {
    id: '4',
    name: 'Ana Martínez',
    role: 'Campeona Regional',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    text: 'Desde que uso Padel Ecommerce, mi comodidad en la cancha ha mejorado notablemente.',
    rating: 5,
  },
];

export const categories = [
  { id: 'hombre', name: 'Hombre', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600' },
  { id: 'mujer', name: 'Mujer', image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600' },
  { id: 'accesorios', name: 'Accesorios', image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600' },
];
