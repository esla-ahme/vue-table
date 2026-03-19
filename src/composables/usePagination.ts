import { computed, ref, watch } from 'vue';
import type { Ref } from 'vue';

export function usePagination(data: Ref<Record<string, any>[]>) {
    const page = ref(1);
    const pageSize = ref(10);

    const totalPages = computed(() => Math.max(1, Math.ceil(data.value.length / pageSize.value)));

    // reset to page 1 when data or pageSize changes
    watch([data, pageSize], () => { page.value = 1; });

    const paginatedData = computed(() => {
        const start = (page.value - 1) * pageSize.value;
        return data.value.slice(start, start + pageSize.value);
    });

    const next = () => { if (page.value < totalPages.value) page.value++; };
    const prev = () => { if (page.value > 1) page.value--; };

    return { page, pageSize, totalPages, paginatedData, next, prev };
}
