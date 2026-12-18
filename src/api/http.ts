
const API_BASE_URL = 'http://localhost:3001';

export async function fetchJson<T>(
    path: string,
    options: RequestInit = {}
): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });

    if (!response.ok) {
        throw new Error(
            `Gagal mengambil data. Status: ${response.status}`
        );
    }

    return (await response.json()) as T;
}
