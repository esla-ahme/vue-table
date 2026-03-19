const sortData = (data: Record<string, any>[], columnKey: string, order: 'asc' | 'desc', type: string): Record<string, any>[] => {
    return [...data].toSorted((a, b) => {
        const aValue = a[columnKey];
        const bValue = b[columnKey];
        
        if (type === 'string') {
            if (order === 'asc') {
                return aValue.localeCompare(bValue);
            } else {
                return bValue.localeCompare(aValue);
            }
        } else if (type === 'number') {
            if (order === 'asc') {
                return aValue - bValue;
            } else {
                return bValue - aValue;
            }
        } else if (type === 'boolean') {
            if (order === 'asc') {
                return (aValue === bValue) ? 0 : aValue ? -1 : 1;
            } else {
                return (aValue === bValue) ? 0 : aValue ? 1 : -1;
            }
        } else if (type === 'date') {
            const aDate = new Date(aValue).getTime();
            const bDate = new Date(bValue).getTime();
            if (order === 'asc') {
                return aDate - bDate;
            } else {
                return bDate - aDate;
            }
        }
        
        return 0; // Default case, should not reach here
    });
}

export default sortData;