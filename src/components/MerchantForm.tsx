
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

import type {
    Merchant,
    MerchantFormValues,
} from '../types/merchant';

import MerchantCard from './MerchantCard';

interface MerchantFormProps {
    onSubmitMerchant: (merchant: Omit<Merchant, 'id'>) => void;
}

const initialFormValues: MerchantFormValues = {
    name: '',
    city: '',
    tier: 'reguler',
    min_order: '',
    promo_text: '',
    agree: false,
};

function MerchantForm({ onSubmitMerchant }: MerchantFormProps) {
    const [formValues, setFormValues] =
        useState<MerchantFormValues>(initialFormValues);

    const [errors, setErrors] = useState<
        Partial<Record<keyof MerchantFormValues, string>>
    >({});

    // Satu fungsi untuk menangani semua input
    const handleChange = (
        event: ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const target = event.target;
        const { name, value } = target;

        const newValue =
            target instanceof HTMLInputElement &&
                target.type === 'checkbox'
                ? target.checked
                : value;

        setFormValues((prev) => ({
            ...prev,
            [name]: newValue,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: '',
        }));
    };

    // Menangani submit dan validasi
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const newErrors: Partial<
            Record<keyof MerchantFormValues, string>
        > = {};

        if (!formValues.name.trim()) {
            newErrors.name = 'Nama toko wajib diisi.';
        }

        if (!formValues.city.trim()) {
            newErrors.city = 'Kota wajib diisi.';
        }

        const minOrder = Number(formValues.min_order);

        if (
            formValues.min_order.trim() === '' ||
            !Number.isFinite(minOrder) ||
            minOrder < 0
        ) {
            newErrors.min_order =
                'Minimal order harus berupa angka 0 atau lebih.';
        }

        if (!formValues.agree) {
            newErrors.agree =
                'Kamu harus menyetujui syarat kemitraan.';
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        const promo = formValues.promo_text.trim();

        const newMerchant: Omit<Merchant, 'id'> = {
            name: formValues.name.trim(),
            city: formValues.city.trim(),
            tier: formValues.tier,
            rating: 0,
            is_open: true,
            min_order: minOrder,
            ...(promo ? { promo_text: promo } : {}),
        };

        onSubmitMerchant(newMerchant);

        setFormValues(initialFormValues);
        setErrors({});
    };

    // Data sementara untuk Live Preview
    const previewMinOrder = Number(formValues.min_order);

    const previewMerchant: Merchant = {
        id: 0,
        name: formValues.name.trim() || '(belum diisi)',
        city: formValues.city,
        tier: formValues.tier,
        rating: 0,
        is_open: true,
        min_order:
            formValues.min_order.trim() !== '' &&
                Number.isFinite(previewMinOrder) &&
                previewMinOrder >= 0
                ? previewMinOrder
                : 0,
        ...(formValues.promo_text.trim()
            ? { promo_text: formValues.promo_text.trim() }
            : {}),
    };

    return (
        <section className="merchant-form-section">
            <div className="form-card">
                <h2>Daftarkan Mitra UMKM</h2>

                <form onSubmit={handleSubmit} noValidate>

                    <div className="form-group">
                        <label htmlFor="name">Nama Toko</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Contoh: Warung Kopi Nusantara"
                            value={formValues.name}
                            onChange={handleChange}
                            className={errors.name ? 'input-invalid' : ''}
                        />
                        {errors.name && (
                            <p className="form-error">{errors.name}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="city">Kota</label>
                        <input
                            id="city"
                            name="city"
                            type="text"
                            placeholder="Contoh: Bandung"
                            value={formValues.city}
                            onChange={handleChange}
                            className={errors.city ? 'input-invalid' : ''}
                        />
                        {errors.city && (
                            <p className="form-error">{errors.city}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="tier">Kategori Mitra</label>
                        <select
                            id="tier"
                            name="tier"
                            value={formValues.tier}
                            onChange={handleChange}
                        >
                            <option value="reguler">Reguler</option>
                            <option value="unggulan">Unggulan</option>
                            <option value="verified">Verified</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="min_order">
                            Minimal Order (Rp)
                        </label>
                        <input
                            id="min_order"
                            name="min_order"
                            type="number"
                            min="0"
                            placeholder="Contoh: 25000"
                            value={formValues.min_order}
                            onChange={handleChange}
                            className={
                                errors.min_order ? 'input-invalid' : ''
                            }
                        />
                        {errors.min_order && (
                            <p className="form-error">
                                {errors.min_order}
                            </p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="promo_text">
                            Informasi Promo (Opsional)
                        </label>
                        <textarea
                            id="promo_text"
                            name="promo_text"
                            placeholder="Contoh: Gratis ongkir minimal belanja Rp50.000"
                            value={formValues.promo_text}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="agree" className="checkbox-label">
                            <input
                                id="agree"
                                name="agree"
                                type="checkbox"
                                checked={formValues.agree}
                                onChange={handleChange}
                            />
                            Saya menyetujui syarat kemitraan
                        </label>
                        {errors.agree && (
                            <p className="form-error">
                                {errors.agree}
                            </p>
                        )}
                    </div>

                    <button type="submit" className="btn-primary">
                        Daftarkan Mitra
                    </button>
                </form>
            </div>

            <div className="merchant-preview">
                <h3>Pratinjau Kartu Mitra</h3>
                <MerchantCard merchant={previewMerchant} />
            </div>
        </section>
    );
}

export default MerchantForm;
