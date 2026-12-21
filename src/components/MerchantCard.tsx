
import type { Merchant } from '../types/merchant';
import { formatMinOrder } from '../utils/merchantFormat';
import StatusBadge from './StatusBadge';

interface MerchantCardProps {
    merchant: Merchant;
    isFavorite: boolean;
    onToggleFavorite: (merchantId: number) => void;
}

function MerchantCard({
    merchant,
    isFavorite,
    onToggleFavorite,
}: MerchantCardProps) {
    const tierLabel: Record<Merchant['tier'], string> = {
        verified: 'Verified',
        unggulan: 'Unggulan',
        reguler: 'Reguler',
    };

    const tierVariant: Record<
        Merchant['tier'],
        'success' | 'warning' | 'danger' | 'neutral'
    > = {
        verified: 'success',
        unggulan: 'warning',
        reguler: 'neutral',
    };

    return (
        <article
            className={`merchant-card ${merchant.is_open ? '' : 'merchant-closed'
                }`}
        >
            <div className="merchant-header">
                <h3>{merchant.name}</h3>

                <div className="merchant-actions">
                    <button
                        type="button"
                        className={`favorite-button ${isFavorite ? 'active' : ''
                            }`}
                        aria-label={
                            isFavorite
                                ? `Hapus ${merchant.name} dari favorit`
                                : `Tambahkan ${merchant.name} ke favorit`
                        }
                        aria-pressed={isFavorite}
                        onClick={() => onToggleFavorite(merchant.id)}
                    >
                        {isFavorite ? '♥' : '♡'}
                    </button>

                    <StatusBadge
                        label={merchant.is_open ? 'Buka' : 'Tutup'}
                        variant={merchant.is_open ? 'success' : 'danger'}
                    />
                </div>
            </div>

            <p className="merchant-city">📍 {merchant.city}</p>

            <div className="merchant-info">
                <StatusBadge
                    label={tierLabel[merchant.tier]}
                    variant={tierVariant[merchant.tier]}
                />

                <p className="merchant-rating">
                    ⭐ {merchant.rating.toFixed(1)}
                </p>
            </div>

            <p className="merchant-order">
                {formatMinOrder(merchant.min_order)}
            </p>

            {merchant.promo_text && (
                <div className="promo-box">
                    🎉 {merchant.promo_text}
                </div>
            )}
        </article>
    );
}

export default MerchantCard;
