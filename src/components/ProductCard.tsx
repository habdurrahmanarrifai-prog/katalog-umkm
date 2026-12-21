import { useState } from 'react'
import type { UpdateProductInput } from '../api/products'
import type { Product } from '../types/product'
import ProductEditForm from './ProductEditForm'

interface ProductCardProps {
    product: Product
    onDelete?: (id: number) => Promise<void>
    onSave?: (id: number, input: UpdateProductInput) => Promise<void>
}

function ProductCard({ product, onDelete, onSave }: ProductCardProps) {
    const [isEditing, setIsEditing] = useState(false)
    // Tentukan apakah produk kehabisan stok (true jika stock === 0)
    const isOutOfStock = product.stock === 0

    async function handleDeleteClick() {
        if (!onDelete) return
        const isConfirmed = window.confirm(
            `Apakah Anda yakin ingin menghapus "${product.name}"?`,
        )
        if (isConfirmed) {
            await onDelete(product.id)
        }
    }

    if (isEditing && onSave) {
        return (
            <article className="product-card">
                <ProductEditForm
                    product={product}
                    onSave={async (input) => {
                        await onSave(product.id, input)
                        setIsEditing(false)
                    }}
                    onCancel={() => setIsEditing(false)}
                />
            </article>
        )
    }

    return (
        <article className="product-card">
            <h3>{product.name}</h3>

            {/* Tampilkan badge draft HANYA jika status produk bernilai 'draft' */}
            {product.status === 'draft' && <span className="badge">Draft</span>}

            <p>{product.description}</p>

            <p>
                <strong>Rp {product.price.toLocaleString('id-ID')}</strong>
            </p>

            {/* Jika isOutOfStock bernilai true, tampilkan 'Stok habis', selain itu `Stok: ${product.stock}` */}
            <p>{isOutOfStock ? 'Stok habis' : `Stok: ${product.stock}`}</p>

            <p>
                <small>UMKM: {product.merchant_name}</small>
            </p>

            {(onSave || onDelete) && (
                <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    {onSave && (
                        <button
                            type="button"
                            className="btn-edit"
                            onClick={() => setIsEditing(true)}
                        >
                            Edit
                        </button>
                    )}
                    {onDelete && (
                        <button
                            type="button"
                            className="btn-delete"
                            onClick={handleDeleteClick}
                        >
                            Hapus
                        </button>
                    )}
                </div>
            )}
        </article>
    )
}

export default ProductCard
