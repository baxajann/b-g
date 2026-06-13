import { Product } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Смартфон Apple iPhone 15 Pro Max 256GB, Natural Titanium',
    price: 15499000,
    oldPrice: 16999000,
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 124,
    category: 'Электроника',
    description: 'Новый iPhone 15 Pro Max с корпусом из титана, улучшенными камерами и разъемом Type-C.'
  },
  {
    id: '2',
    title: 'Беспроводные наушники Apple AirPods Pro 2',
    price: 2999000,
    oldPrice: 3499000,
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    reviewsCount: 532,
    category: 'Электроника',
    description: 'Лучшие наушники с активным шумоподавлением и прозрачным режимом.'
  },
  {
    id: '3',
    title: 'Телевизор Samsung 55" 4K Smart TV',
    price: 5499000,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=600&auto=format&fit=crop',
    rating: 4.7,
    reviewsCount: 89,
    category: 'Бытовая техника',
    description: 'Яркий и четкий экран, поддержка всех современных стриминговых сервисов.'
  },
  {
    id: '4',
    title: 'Кофемашина DeLonghi Magnifica',
    price: 4299000,
    oldPrice: 5199000,
    image: 'https://images.unsplash.com/photo-1517502474497-2b3ab60914c6?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    reviewsCount: 215,
    category: 'Бытовая техника',
    description: 'Идеальный кофе каждое утро всего одним нажатием кнопки.'
  },
  {
    id: '5',
    title: 'Умные часы Samsung Galaxy Watch 6 Classic',
    price: 3599000,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=600&auto=format&fit=crop',
    rating: 4.6,
    reviewsCount: 145,
    category: 'Электроника',
    description: 'Стильные и функциональные часы для контроля здоровья и спорта.'
  },
  {
    id: '6',
    title: 'Кроссовки Nike Air Force 1',
    price: 1299000,
    oldPrice: 1599000,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop',
    rating: 4.8,
    reviewsCount: 423,
    category: 'Обувь',
    description: 'Классические кроссовки, которые подходят под любой стиль.'
  },
  {
    id: '7',
    title: 'Рюкзак городской водонепроницаемый',
    price: 350000,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop',
    rating: 4.5,
    reviewsCount: 76,
    category: 'Аксессуары',
    description: 'Удобный и вместительный рюкзак для ноутбука и повседневных вещей.'
  },
  {
    id: '8',
    title: 'Игровая приставка Sony PlayStation 5',
    price: 6899000,
    oldPrice: 7500000,
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b90cd?q=80&w=600&auto=format&fit=crop',
    rating: 5.0,
    reviewsCount: 892,
    category: 'Электроника',
    description: 'Консоль нового поколения для невероятных эмоций от игр.'
  }
];

export const CATEGORIES = [
  'Электроника',
  'Бытовая техника',
  'Одежда',
  'Обувь',
  'Аксессуары',
  'Красота',
  'Здоровье',
  'Дом'
];
