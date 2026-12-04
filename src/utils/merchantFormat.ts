
export function formatMinOrder(amount: number): string {
    if (amount === 0) {
        return 'Tanpa minimal order';
    }

    return `Min. order ${new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(amount)}`;
}
