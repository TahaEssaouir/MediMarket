export interface Produit {
  id: number;
  name: string;
  description: string;
  prix: number;
  quantite: number;
  icon: string;
}

export interface ProduitResponse {
  produitList: Produit[];
  message?: string;
}

export interface ProduitWrapper {
  produitList: Produit[]; // Liste des produits
}

