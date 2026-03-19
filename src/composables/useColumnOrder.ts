import { computed, ref } from 'vue';
import type { Ref } from 'vue';
import type { IColumn } from '../types/column';

export function useColumnOrder(
    columnsConfig: Ref<IColumn[]>,
    hiddenColumns: Ref<string[]>
) {
    const columnOrder = ref<string[]>(columnsConfig.value.map(c => c.key));

    const visibleColumns = computed(() =>
        columnOrder.value
            .map(key => columnsConfig.value.find(c => c.key === key)!)
            .filter(col => col && !hiddenColumns.value.includes(col.key))
    );

    const reorderColumns = (newVisibleKeys: string[]) => {
        const order = [...columnOrder.value];
        const visibleIndices = order
            .map((key, idx) => ({ key, idx }))
            .filter(({ key }) => !hiddenColumns.value.includes(key))
            .map(({ idx }) => idx);
        newVisibleKeys.forEach((key, i) => {
            order[visibleIndices[i]] = key;
        });
        columnOrder.value = order;
    };

    return { columnOrder, visibleColumns, reorderColumns };
}
