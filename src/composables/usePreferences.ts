import { onMounted, type Ref } from 'vue';

interface Preferences {
    pageSize: number;
    sortKey: string;
    sortDirection: 'asc' | 'desc';
    columnOrder: string[];
    hiddenColumns: string[];
}

export function usePreferences(
    storageKey: string,
    pageSize: Ref<number>,
    sortKey: Ref<string>,
    sortDirection: Ref<'asc' | 'desc'>,
    columnOrder: Ref<string[]>,
    hiddenColumns: Ref<string[]>
) {
    const save = () => {
        const prefs: Preferences = {
            pageSize: pageSize.value,
            sortKey: sortKey.value,
            sortDirection: sortDirection.value,
            columnOrder: [...columnOrder.value],
            hiddenColumns: [...hiddenColumns.value],
        };
        localStorage.setItem(storageKey, JSON.stringify(prefs));
    };

    const load = () => {
        const raw = localStorage.getItem(storageKey);
        if (!raw) return;
        try {
            const prefs: Preferences = JSON.parse(raw);
            if (prefs.pageSize) pageSize.value = prefs.pageSize;
            if (prefs.sortKey) sortKey.value = prefs.sortKey;
            if (prefs.sortDirection) sortDirection.value = prefs.sortDirection;
            if (prefs.columnOrder?.length) columnOrder.value = prefs.columnOrder;
            if (prefs.hiddenColumns) hiddenColumns.value = prefs.hiddenColumns;
        } catch {}
    };

    onMounted(load);

    return { save };
}
