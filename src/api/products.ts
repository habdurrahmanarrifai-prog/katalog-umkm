import type { CreateProductInput, Product } from "../types/product";
import { fetchJson } from "./http";

export async function Products(): Promise<Product[]> {
    return fetchJson<Product[]>("/products");
}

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