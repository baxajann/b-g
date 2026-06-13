export interface Product {
  id: string;
  title: string;
  price: number;
  oldPrice?: number;
  image: string;
  rating: number;
  reviewsCount: number;
  category: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}
