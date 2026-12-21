// src/components/ProductList.tsx
import type { Product } from "../types/product";
import ProductCard from "./ProductCard";

interface ProductListProps {
    products: Product[];
    onDelete: (id: number) => Promise<void>;
}

export default function ProductList({ products, onDelete }: ProductListProps) {
    if (products.length === 0) {
        return <p className="empty-message">Belum ada data produk</p>;
    }

    return (
        <div className="product-list">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} onDelete={onDelete} />
            ))}
        </div>
    );
}