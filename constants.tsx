
import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'c1',
    name: 'Velvet Dream Cake',
    category: 'cakes',
    price: 45.00,
    description: 'A moist red velvet layered with rich cream cheese frosting.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c2',
    name: 'Citrus Zest Sponge',
    category: 'cakes',
    price: 38.00,
    description: 'Light lemon sponge cake with tangy lemon curd filling.',
    image: 'https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p1',
    name: 'Flaky Butter Croissant',
    category: 'pastries',
    price: 4.50,
    description: 'Traditional French pastry made with 100% pure butter.',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p2',
    name: 'Pain au Chocolat',
    category: 'pastries',
    price: 5.25,
    description: 'Golden, buttery pastry layers wrapped around dark chocolate.',
    image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cu1',
    name: 'Lavender Honey Cupcake',
    category: 'cupcakes',
    price: 3.75,
    description: 'Floral notes balanced with local raw honey sweetness.',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cu2',
    name: 'Espresso Swirl Cupcake',
    category: 'cupcakes',
    price: 4.00,
    description: 'Rich dark chocolate cake with espresso bean buttercream.',
    image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b1',
    name: 'Artisan Sourdough',
    category: 'breads',
    price: 8.50,
    description: '48-hour fermented loaf with a perfect crunchy crust.',
    image: 'https://images.unsplash.com/photo-1585478259715-876a6a81fc08?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b2',
    name: 'Rosemary Focaccia',
    category: 'breads',
    price: 7.00,
    description: 'Italian flatbread topped with fresh rosemary and sea salt.',
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=800'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    user: 'Sarah Jenkins',
    rating: 5,
    comment: 'The Red Velvet cake was the highlight of our party! Everyone loved the cream cheese frosting.',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: 'r2',
    user: 'Mark Thompson',
    rating: 5,
    comment: 'Best sourdough in the city. Perfectly tangy and great texture.',
    avatar: 'https://i.pravatar.cc/150?u=mark'
  },
  {
    id: 'r3',
    user: 'Emily Rose',
    rating: 4,
    comment: 'Their cupcakes are as beautiful as they are delicious. Lavender honey is a must-try!',
    avatar: 'https://i.pravatar.cc/150?u=emily'
  }
];
