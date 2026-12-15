import type { Product } from '../types/product'

interface ProductCardProps {
    product: Product
}

function ProductCard({ product }: ProductCardProps) {
    // TODO 1: Tentukan apakah produk kehabisan stok (true jika stock === 0)
    const isOutOfStock = product.stock === 0

    return (
        <article
            className={`product-card ${isOutOfStock ? 'product-card--out-of-stock' : ''}`}
        >
            <div className="product-card-header">
                <h3>{product.name}</h3>

                {/* Tampilkan badge draft HANYA jika status produk bernilai 'draft' */}
                {product.status === 'draft' && (
                    <span className="badge badge-draft">Draft</span>
                )}
            </div>

            <p className="product-description">{product.description}</p>

            <div className="product-meta">
                <strong className="product-price">
                    Rp {product.price.toLocaleString('id-ID')}
                </strong>

                {/* TODO 2: Gunakan ternary operator: jika isOutOfStock bernilai true,
          tampilkan teks 'Stok habis', selain itu tampilkan `Stok: ${product.stock}` */}
                <span
                    className={`product-stock ${isOutOfStock ? 'stock-empty' : 'stock-available'}`}
                >
                    {isOutOfStock ? 'Stok habis' : `Stok: ${product.stock}`}
                </span>
            </div>

            <p className="product-merchant">
                <small>UMKM: {product.merchant_name}</small>
            </p>
        </article>
    )
}

export default ProductCard