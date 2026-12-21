import type { CreateProductInput, Product } from '../types/product'
import { fetchJson } from './http'

// Tipe data input pembaruan produk (semua kolom opsional)
export type UpdateProductInput = Partial<CreateProductInput>

export function getProducts(): Promise<Product[]> {
    return fetchJson<Product[]>('/products')
}

export function createProduct(input: CreateProductInput): Promise<Product> {
    return fetchJson<Product>('/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...input, created_at: new Date().toISOString() }),
    })
}

export function updateProduct(id: number, input: UpdateProductInput): Promise<Product> {
    return fetchJson<Product>(`/products/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
    })
}

export function deleteProduct(id: number): Promise<void> {
    return fetchJson<void>(`/products/${id}`, {
        method: 'DELETE',
    })
}
