export interface Book {
  id: number;
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  year: string;
  buyLink?: string;
}