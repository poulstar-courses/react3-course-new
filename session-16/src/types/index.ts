// session 7 & 9
export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  thumbnail: string;
  images: string[];
}
// end session 7 & 9

// session 8
export interface Post {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: { likes: number };
  views: number;
}
// end of session 8

// sessoin 16
export interface CartItem {
  product: Product;
  quantity: number;
}
// end of session 16