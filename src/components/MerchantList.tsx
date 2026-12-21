
import type { Merchant } from '../types/merchant';
import MerchantCard from './MerchantCard';

interface MerchantListProps {
    merchants: Merchant[];
}

function MerchantList({ merchants }: MerchantListProps) {
    const openMerchants = merchants.filter(
        (merchant) => merchant.is_open
    ).length;

    if (merchants.length === 0) {
        return (
            <p className="empty-state">
                Belum ada mitra UMKM yang terdaftar.
            </p>
        );
    }

    return (
        <section className="merchant-section">
            <p className="merchant-summary">
                Menampilkan {merchants.length} mitra (
                {openMerchants} sedang buka)
            </p>

            <div className="merchant-list">
                {merchants.map((merchant) => (
                    <MerchantCard
                        key={merchant.id}
                        merchant={merchant} isFavorite={false} onToggleFavorite={function (_merchantId: number): void {
                            throw new Error('Function not implemented.');
                        }} />
                ))}
            </div>
        </section>
    );
}

export default MerchantList;
