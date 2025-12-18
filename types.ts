
export interface Product {
  id: string;
  name: string;
  category: 'Equipment' | 'Supplements' | 'Apparel';
  price: number;
  rating: number;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
