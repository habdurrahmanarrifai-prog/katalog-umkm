
import { useState, useEffect } from 'react';

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

function AbortFetchComponent() {
    const [data, setData] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const abortController = new AbortController();
        const signal = abortController.signal;

        const fetchData = async () => {
            try {
                const response = await fetch(
                    'https://jsonplaceholder.typicode.com/posts/1',
                    { signal }
                );

                if (!response.ok) {
                    throw new Error(
                        `HTTP error! status: ${response.status}`
                    );
                }

                const result: Post = await response.json();
                setData(result);

            } catch (err) {
                if (err instanceof Error) {
                    if (err.name === 'AbortError') {
                        console.log('Fetch dibatalkan');
                    } else {
                        setError(err.message);
                    }
                } else {
                    setError('Terjadi kesalahan yang tidak diketahui');
                }

            } finally {
                if (!abortController.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        // Cleanup: membatalkan permintaan saat komponen dilepas
        return () => {
            abortController.abort();
            console.log('Permintaan dibatalkan saat cleanup.');
        };

    }, []);

    if (loading) {
        return <p>Memuat data (dengan pembatalan)...</p>;
    }

    if (error) {
        return <p>Terjadi kesalahan: {error}</p>;
    }

    if (!data) {
        return <p>Data tidak ditemukan.</p>;
    }

    return (
        <div>
            <h2>Data dari Fetch API (dengan AbortController)</h2>
            <h3>{data.title}</h3>
            <p>{data.body}</p>
        </div>
    );
}

export default AbortFetchComponent;
