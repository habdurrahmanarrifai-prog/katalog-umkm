
import { useEffect, useState } from 'react';
import { getMerchants } from '../api/merchants';
import type { Merchant } from '../types/merchant';
import MerchantList from '../components/MerchantList';

function MerchantsPage() {
    const [merchants, setMerchants] = useState<Merchant[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');
    const [statusFilter, setStatusFilter] = useState<
        'semua' | 'buka' | 'tutup'
    >('semua');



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

    if (isLoading) {
        return <p>Sedang memuat data mitra...</p>;
    }

    if (errorMessage) {
        return (
            <p role="alert">
                Gagal memuat data mitra: {errorMessage}
            </p>
        );
    }


    const filteredMerchants = merchants.filter((merchant) => {
        if (statusFilter === 'buka') return merchant.is_open;
        if (statusFilter === 'tutup') return !merchant.is_open;
        return true;
    });

    return (
        <>
            <div className="filter-container">
                <button
                    className={`filter-button ${statusFilter === 'semua' ? 'active' : ''
                        }`}
                    onClick={() => setStatusFilter('semua')}
                >
                    Semua
                </button>

                <button
                    className={`filter-button ${statusFilter === 'buka' ? 'active' : ''
                        }`}
                    onClick={() => setStatusFilter('buka')}
                >
                    Buka
                </button>

                <button
                    className={`filter-button ${statusFilter === 'tutup' ? 'active' : ''
                        }`}
                    onClick={() => setStatusFilter('tutup')}
                >
                    Tutup
                </button>
            </div>

            <MerchantList merchants={filteredMerchants} />
        </>
    );

}

export default MerchantsPage;
