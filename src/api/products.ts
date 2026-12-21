import type { CreateProductInput, Product, ProductStatus } from "../types/product";
import { fetchJson } from "./http";

export async function getProducts(): Promise<Product[]> {
    return fetchJson<Product[]>("/products");
}

export const Products = getProducts;

export async function createProduct(
    input: CreateProductInput
): Promise<Product> {
    return fetchJson<Product>("/products", {
        method: "POST",
        body: JSON.stringify({
            ...input,
            created_at: new Date().toISOString(),
            id: Math.floor(Math.random() * 99999),
        }),
    });
}

export async function deleteProduct(id: number): Promise<void> {
    await fetchJson<unknown>(`/products/${id}`, {
        method: "DELETE",
    });
}

// Versi Eksplisit (Sangat mudah dibaca):
export interface UpdateProductInput {
    name?: string
    description?: string
    price?: number
    stock?: number
    status?: ProductStatus
    category_id?: number
    merchant_name?: string
}

export async function updateProduct(
    id: number,
    input: UpdateProductInput
): Promise<Product> {
    return fetchJson<Product>(`/products/${id}`, {
        method: "PATCH",
        body: JSON.stringify(input),
    });
}