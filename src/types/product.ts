export type ProductStatus = "active" | "draft";

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    status: ProductStatus;
    merchant_name: string;
    category_id: number;
    created_at: string;
}

export type CreateProductInput = Omit<Product, 'id' | 'created_at'>

export interface CreateProductInput {
    name: string
    description: string
    price: number
    stock: number
    status: ProductStatus
    category_id: number
    merchant_name: string
}
