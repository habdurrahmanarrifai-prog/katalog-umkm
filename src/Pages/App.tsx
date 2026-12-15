
import { useState } from 'react';

import { merchants as initialMerchants } from '../data/merchants';
import type { Merchant } from '../types/merchant';

import MerchantForm from '../components/MerchantForm';
import MerchantList from '../components/MerchantList';

function App() {
    const [merchants, setMerchants] = useState<Merchant[]>(
        initialMerchants
    );

    const handleAddMerchant = (
        newMerchant: Omit<Merchant, 'id'>
    ) => {
        setMerchants((prev) => [
            ...prev,
            {
                ...newMerchant,
                id: Date.now(),
            },
        ]);
    };

    return (
        <main className="app-container">
            <header className="page-header">
                <span className="page-eyebrow">Katalog UMKM</span>
                <h1>Direktori Mitra UMKM</h1>
                <p>
                    Temukan berbagai mitra UMKM terbaik
                    di sekitar Anda.
                </p>
            </header>

            <MerchantForm onSubmitMerchant={handleAddMerchant} />

            <MerchantList merchants={merchants} />
        </main>
    );
}

export default App;
