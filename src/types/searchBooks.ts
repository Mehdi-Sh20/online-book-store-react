
// SearchBooks object:
export interface IBook {
  id: number;
  title: string;
  author?: string;
  price?: number;
  imageUrl?: string;
  source: "products" | "popular" | "child" | "recommend";
}
