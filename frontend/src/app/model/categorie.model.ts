export interface Category {
  id: number;
  nomCategorie: string;
  description: string;
}

export interface Response1 {
  categorieList: Category[];
  message?: string;
}
