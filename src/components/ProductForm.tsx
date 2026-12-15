// src/components/ProductForm.tsx
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { CreateProductInput, ProductsStatus } from '../types/product'

// Nilai input mentah dari elemen HTML form
interface FormValues {
    name: string
    description: string
    price: string
    stock: string
    status: ProductsStatus
    merchant_name: string
}

const emptyValues: FormValues = {
    name: '',
    description: '',
    price: '',
    stock: '',
    status: 'active',
    merchant_name: '',
}

// Fungsi konversi nilai teks HTML menjadi objek CreateProductInput yang siap kirim
function toInput(values: FormValues): CreateProductInput {
    return {
        name: values.name.trim(),
        description: values.description.trim(),
        // TODO 1: Konversikan price dan stock dari string ke number
        price: Number(values.price),
        stock: Number(values.stock),
        status: values.status,
        category_id: 1, // Kategori sementara diisi 1 (Kuliner), akan dinamis di Bulan 3
        merchant_name: values.merchant_name.trim(),
    }
}

interface ProductFormProps {
    onSubmit: (input: CreateProductInput) => Promise<void>
}

function ProductForm({ onSubmit }: ProductFormProps) {
    const [values, setValues] = useState<FormValues>(emptyValues)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)

    function handleChange(
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) {
        const { name, value } = event.target
        setValues((current) => ({ ...current, [name]: value }))
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsSubmitting(true)
        setErrorMessage(null)

        try {
            // TODO 2: Panggil prop onSubmit dengan data yang sudah dikonversi via toInput(values)
            await onSubmit(toInput(values))
            // Kosongkan form kembali setelah berhasil
            setValues(emptyValues)
        } catch (error) {
            setErrorMessage(error instanceof Error ? error.message : 'Terjadi kendala saat menyimpan')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form className="product-form" onSubmit={handleSubmit}>
            <h2>Tambah Produk UMKM Baru</h2>

            <div className="form-group">
                <label>
                    Nama Produk:
                    <input
                        name="name"
                        placeholder="Contoh: Kopi Arabika Gayo 250g"
                        value={values.name}
                        onChange={handleChange}
                        required
                    />
                </label>
            </div>

            <div className="form-group">
                <label>
                    Deskripsi:
                    <textarea
                        name="description"
                        placeholder="Jelaskan keunggulan dan detail singkat produk..."
                        value={values.description}
                        onChange={handleChange}
                    />
                </label>
            </div>

            <div className="form-grid-2">
                <div className="form-group">
                    <label>
                        Harga (Rp):
                        <input
                            name="price"
                            type="number"
                            min="0"
                            placeholder="Contoh: 45000"
                            value={values.price}
                            onChange={handleChange}
                            required
                        />
                    </label>
                </div>

                <div className="form-group">
                    <label>
                        Stok:
                        <input
                            name="stock"
                            type="number"
                            min="0"
                            placeholder="Contoh: 20"
                            value={values.stock}
                            onChange={handleChange}
                            required
                        />
                    </label>
                </div>
            </div>

            <div className="form-grid-2">
                <div className="form-group">
                    <label>
                        Status Publikasi:
                        <select name="status" value={values.status} onChange={handleChange}>
                            <option value="active">Aktif (Tersedia)</option>
                            <option value="draft">Draft (Disimpan Sementara)</option>
                        </select>
                    </label>
                </div>

                <div className="form-group">
                    <label>
                        Nama UMKM:
                        <input
                            name="merchant_name"
                            placeholder="Contoh: Kedai Kopi Nusantara"
                            value={values.merchant_name}
                            onChange={handleChange}
                            required
                        />
                    </label>
                </div>
            </div>

            {errorMessage !== null && (
                <p role="alert" className="form-error">
                    {errorMessage}
                </p>
            )}

            <button type="submit" className="btn-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Menyimpan ke Server...' : 'Simpan Produk'}
            </button>
        </form>
    )
}

export default ProductForm