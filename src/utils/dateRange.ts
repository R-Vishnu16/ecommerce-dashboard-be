export function getDateRange(period: string): { from: Date; to: Date } {
    const to = new Date();
    const from = new Date();

    switch (period.toLowerCase()) {
        case 'today':
            from.setHours(0, 0, 0, 0);
            break;
        case 'week':
            from.setDate(to.getDate() - 7);
            break;
        case 'month':
            from.setMonth(to.getMonth() - 1);
            break;
        case 'year':
            from.setFullYear(to.getFullYear() - 1);
            break;
        case '7days':
            from.setDate(to.getDate() - 7);
            break;
        case '30days':
            from.setDate(to.getDate() - 30);
            break;
        case '90days':
            from.setDate(to.getDate() - 90);
            break;
        default:
            // Default to last 30 days
            from.setDate(to.getDate() - 30);
    }

    return { from, to };
}
