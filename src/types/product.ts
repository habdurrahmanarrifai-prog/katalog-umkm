import type { ReactNode } from "react";

export type ProductStatus = "active" | "draft";

export interface Product {
    sku: ReactNode;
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

export type CreateProductInput = Omit<Product, "id" | "created_at">;



