import { computed, ref } from 'vue';
import type { Ref } from 'vue';
import sortData from '../utils/sort';
import type { IColumn } from '../types/column';

export function useSort(data: Ref<Record<string, any>[]>, columnsConfig: Ref<IColumn[]>) {
    const sortKey = ref('');
    const sortDirection = ref<'asc' | 'desc'>('asc');

    const sortedData = computed(() => {
        if (!sortKey.value) return data.value;
        const col = columnsConfig.value.find(c => c.key === sortKey.value);
        return sortData(data.value, sortKey.value, sortDirection.value, col?.type || 'string');
    });

    const sort = (columnKey: string) => {
        if (sortKey.value === columnKey) {
            if (sortDirection.value === 'asc') {
                sortDirection.value = 'desc';
            } else {
                sortKey.value = '';
                sortDirection.value = 'asc';
            }
        } else {
            sortKey.value = columnKey;
            sortDirection.value = 'asc';
        }
    };

    return { sortKey, sortDirection, sortedData, sort };
}
