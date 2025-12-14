export type Difficulty = 'Einfach' | 'Mittel' | 'Schwer';

export interface Ingredient {
  name: string;
  amount?: string;
}

export interface Review {
  username: string;
  avatar: string;
  rating: number; // 1-5
  comment: string;
  date: Date;
}

export interface Recipe {
  id: string;
  title: string;
  image: string;
  description: string;
  prepTime: number;
  difficulty: Difficulty;
  rating: number; // Durchschnittsbewertung
  ratingCount: number; // Anzahl der Bewertungen
  author: {
    name: string;
    avatar: string;
  };
  ingredients: Ingredient[];
  steps: string[];
  reviews: Review[]; // Neue Liste für Kommentare
}
