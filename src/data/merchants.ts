
import type { Merchant } from '../types/merchant';

export const merchants: Merchant[] = [
    {
        id: 1,
        name: 'Warung Berkah',
        city: 'Magelang',
        tier: 'verified',
        rating: 4.8,
        is_open: true,
        min_order: 50000,
        promo_text: 'Diskon 10% min. belanja 50rb',
    },
    {
        id: 2,
        name: 'Toko Sembako Makmur',
        city: 'Yogyakarta',
        tier: 'unggulan',
        rating: 4.7,
        is_open: true,
        min_order: 0,
    },
    {
        id: 3,
        name: 'Dapur Bu Siti',
        city: 'Semarang',
        tier: 'reguler',
        rating: 3.8,
        is_open: false,
        min_order: 25000,
    },
    {
        id: 4,
        name: 'Kerajinan Nusantara',
        city: 'Solo',
        tier: 'verified',
        rating: 4.9,
        is_open: true,
        min_order: 75000,
        promo_text: 'Gratis ongkir untuk pembelian tertentu',
    },
    {
        id: 5,
        name: 'Toko Alat Rumah',
        city: 'Magelang',
        tier: 'reguler',
        rating: 3.6,
        is_open: false,
        min_order: 30000,
    },
];
