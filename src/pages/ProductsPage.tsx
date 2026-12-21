import { useEffect, useState } from 'react';
import { deleteProduct, getProducts, updateProduct } from '../api/products';
import type { UpdateProductInput } from '../api/products';
import ProductList from '../components/ProductList';
import type { Product } from '../types/product';

function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        let ignore = false;

        async function loadProducts() {
            try {
                setIsLoading(true);
                setErrorMessage('');

                const data = await getProducts();

                if (!ignore) {
                    setProducts(data);
                }
            } catch (error: unknown) {
                if (!ignore) {
                    const message =
                        error instanceof Error
                            ? error.message
                            : 'Terjadi kesalahan saat mengambil data produk.';
                    setErrorMessage(message);
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        }

        loadProducts();

        return () => {
            ignore = true;
        };
    }, []);

    async function handleDeleteProduct(id: number) {
        try {
            // 1. Panggil server untuk menghapus di database json-server
            await deleteProduct(id);
            // 2. Buang produk dari daftar state lokal
            setProducts((current) => current.filter((product) => product.id !== id));
        } catch (error) {
            alert(error instanceof Error ? error.message : 'Gagal menghapus produk');
        }
    }

    async function handleSaveProduct(id: number, input: UpdateProductInput) {
        // 1. Kirim perubahan PATCH ke server
        const updatedProduct = await updateProduct(id, input);

        // 2. Perbarui state lokal menggunakan jurus .map()
        setProducts((current) =>
            current.map((product) => (product.id === id ? updatedProduct : product)),
        );
    }

    if (isLoading) {
        return <p className="loading-state">Sedang memuat data produk...</p>;
    }

    if (errorMessage) {
        return (
            <p role="alert" className="error-state">
                Gagal memuat produk: {errorMessage}
            </p>
        );
    }

    return (
        <section className="products-section">
            <p className="products-summary">
                Menampilkan {products.length} produk dari server
            </p>
            <ProductList
                products={products}
                onDelete={handleDeleteProduct}
                onSave={handleSaveProduct}
            />
        </section>
    );
}

export default ProductsPage;
