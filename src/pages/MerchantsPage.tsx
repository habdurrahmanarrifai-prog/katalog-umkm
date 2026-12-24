
import { useEffect, useState } from 'react';
import { getMerchants } from '../api/merchants';
import type { Merchant } from '../types/merchant';
import MerchantList from '../components/MerchantList';

function MerchantsPage() {
    const [merchants, setMerchants] = useState<Merchant[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');

    // State filter status
    const [statusFilter, setStatusFilter] = useState<
        'semua' | 'buka' | 'tutup'
    >('semua');

    // Menghitung hasil filter saat render
    const filteredMerchants = merchants.filter((merchant) => {
        if (statusFilter === 'buka') {
            return merchant.is_open;
        }

        if (statusFilter === 'tutup') {
            return !merchant.is_open;
        }

        return true;
    });

    // Mengambil data dari server
    useEffect(() => {
        let ignore = false;

        async function loadMerchants() {
            try {
                setIsLoading(true);
                setErrorMessage('');

                const data = await getMerchants();

                if (!ignore) {
                    setMerchants(data);
                }
            } catch (error: unknown) {
                if (!ignore) {
                    const message =
                        error instanceof Error
                            ? error.message
                            : 'Terjadi kesalahan saat mengambil data mitra.';

                    setErrorMessage(message);
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        }

        loadMerchants();

        return () => {
            ignore = true;
        };
    }, []);

    // Kondisi loading
    if (isLoading) {
        return <p>Sedang memuat data mitra...</p>;
    }

    // Kondisi error
    if (errorMessage) {
        return (
            <p role="alert">
                Gagal memuat data mitra: {errorMessage}
            </p>
        );
    }

    // Tampilan utama dan tombol filter
    return (
        <>
            <div className="filter-container">
                <button
                    type="button"
                    className={
                        statusFilter === 'semua'
                            ? 'filter-button active'
                            : 'filter-button'
                    }
                    onClick={() => setStatusFilter('semua')}
                >
                    Semua
                </button>

                <button
                    type="button"
                    className={
                        statusFilter === 'buka'
                            ? 'filter-button active'
                            : 'filter-button'
                    }
                    onClick={() => setStatusFilter('buka')}
                >
                    Buka
                </button>

                <button
                    type="button"
                    className={
                        statusFilter === 'tutup'
                            ? 'filter-button active'
                            : 'filter-button'
                    }
                    onClick={() => setStatusFilter('tutup')}
                >
                    Tutup
                </button>
            </div>

            {filteredMerchants.length === 0 ? (
                <p className="empty-state">
                    Tidak ada mitra yang sesuai dengan filter.
                </p>
            ) : (
                <MerchantList merchants={filteredMerchants} />
            )}
        </>
    );
}

export default MerchantsPage;
