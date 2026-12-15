export type ProductsStatus = "active" | "draft";

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    status: ProductsStatus;
    merchant_name: string;
    category_id: number;
    created_at: string;
}

export type CreateProductInput = Omit<Product, 'id' | 'created_at'>

export interface CreateProductsInput {
    name: string
    description: string
    price: number
    stock: number
    status: ProductsStatus
    category_id: number
    merchant_name: string
}
