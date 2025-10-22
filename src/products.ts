
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Classic T-Shirt',
    price: 25,
    image: 'https://via.placeholder.com/500x500.png?text=Classic+T-Shirt',
    description: 'A classic t-shirt made from 100% cotton.',
  },
  {
    id: 2,
    name: 'Denim Jeans',
    price: 75,
    image: 'https://via.placeholder.com/500x500.png?text=Denim+Jeans',
    description: 'A pair of stylish denim jeans.',
  },
  {
    id: 3,
    name: 'Hoodie',
    price: 50,
    image: 'https://via.placeholder.com/500x500.png?text=Hoodie',
    description: 'A comfortable hoodie for everyday wear.',
  },
  {
    id: 4,
    name: 'Sneakers',
    price: 100,
    image: 'https://via.placeholder.com/500x500.png?text=Sneakers',
    description: 'A pair of stylish and comfortable sneakers.',
  },
  {
    id: 5,
    name: 'Beanie',
    price: 20,
    image: 'https://via.placeholder.com/500x500.png?text=Beanie',
    description: 'A warm and stylish beanie.',
  },
  {
    id: 6,
    name: 'Backpack',
    price: 60,
    image: 'https://via.placeholder.com/500x500.png?text=Backpack',
    description: 'A durable and spacious backpack.',
  },
];
