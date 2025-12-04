export interface CreateProductDTO {
  name: string;
  category: string;
  price: number;
  stock: number;
  status?: "ACTIVE" | "LOW_STOCK" | "OUT_OF_STOCK";
}

export interface UpdateProductDTO {
  name?: string;
  category?: string;
  price?: number;
  stock?: number;
  status?: "ACTIVE" | "LOW_STOCK" | "OUT_OF_STOCK";
}
