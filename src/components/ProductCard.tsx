// src/components/ProductCard.tsx
import type { Product } from "../types/product";
import { formatRupiah } from "../utils/format";

interface ProductCardProps {
    product: Product;
    onDelete: (id: number) => Promise<void>;
}

export default function ProductCard({ product, onDelete }: ProductCardProps) {
    const isOutOfStock = product.stock === 0;

    async function handleDeleteClick() {
        const isConfirmed = window.confirm(
            `Apakah Anda yakin ingin menghapus "${product.name}"?`,
        );

        if (isConfirmed) {
            await onDelete(product.id);
        }
    }

    return (
        <article className="product-card">
            <div className="product-card-header">
                <h3>{product.name}</h3>
                {product.status === "draft" && <span className="badge">Draft</span>}
            </div>

            <p className="product-description">{product.description}</p>

            <p className="product-price">{formatRupiah(product.price)}</p>

            <p className={isOutOfStock ? "stock-warning" : ""}>
                {isOutOfStock ? "Stok habis" : `Stok: ${product.stock}`}
            </p>

            <footer className="product-footer">
                <span>UMKM: {product.merchant_name}</span>
                <span className="product-sku">{product.sku}</span>
            </footer>

            <button type="button" onClick={handleDeleteClick}>
                Hapus
            </button>
        </article>
    );
}