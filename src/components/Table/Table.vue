<script setup lang="ts">
import { computed, reactive, ref, toRef } from 'vue';
import { DynamicScroller, DynamicScrollerItem } from 'vue-virtual-scroller';
import 'vue-virtual-scroller/dist/vue-virtual-scroller.css';
import { DnDProvider } from '@vue-dnd-kit/core';
import type { TableProps, TableStatus } from '../../types/table';
import Loading from '../Loading.vue';
import TableHead from './TableHead.vue';
import TableRow from './TableRow.vue';
import TableToolbar from './TableToolbar.vue';
import TableFooter from './TableFooter.vue';
import { useSort } from '../../composables/useSort';
import { useGlobalSearch } from '../../composables/useGlobalSearch';
import { usePagination } from '../../composables/usePagination';

const props = defineProps<TableProps>();
const tableStatus: TableStatus = reactive({
    page: 1,
    pageSize: 10,
    hiddenColumns: [],
    columnSearch: {},
});

const columnOrder = ref<string[]>(props.columnsConfig.map(c => c.key));
const isDragging = ref(false);

const reorderColumns = (newVisibleKeys: string[]) => {
    const order = [...columnOrder.value];
    // Find the positions occupied by visible columns in the full order
    const visibleIndices = order
        .map((key, idx) => ({ key, idx }))
        .filter(({ key }) => !tableStatus.hiddenColumns.includes(key))
        .map(({ idx }) => idx);
    // Write the new visible key order back into those positions
    newVisibleKeys.forEach((key, i) => {
        order[visibleIndices[i]] = key;
    });
    columnOrder.value = order;
};

const { filteredData, gSearch, searchTerm } = useGlobalSearch(toRef(props, 'data'));
const { sortedData, sort } = useSort(filteredData, toRef(props, 'columnsConfig'));
const { page, pageSize, totalPages, paginatedData, next, prev } = usePagination(sortedData);

const visibleColumns = computed(() =>
    columnOrder.value
        .map(key => props.columnsConfig.find(c => c.key === key)!)
        .filter(col => col && !tableStatus.hiddenColumns.includes(col.key))
);

const MAX_CHARS = 30;
const CHAR_PX = 8;
const MIN_COL_PX = 100;
const CELL_PADDING = 32;

const colWidths = computed(() => {
    const sample = props.data.slice(0, 50);
    return props.columnsConfig.reduce((acc, col) => {
        if (col.width) {
            acc[col.key] = col.width;
            return acc;
        }
        const maxLen = sample.reduce(
            (max, row) => Math.max(max, String(row[col.key] ?? '').length),
            col.title.length
        );
        acc[col.key] = Math.max(MIN_COL_PX, Math.min(maxLen, MAX_CHARS) * CHAR_PX + CELL_PADDING);
        return acc;
    }, {} as Record<string, number>);
});

const gridTemplate = computed(() =>
    visibleColumns.value.map(col => `${colWidths.value[col.key]}px`).join(' ')
);

const tableWidth = computed(() =>
    `${visibleColumns.value.reduce((sum, col) => sum + colWidths.value[col.key], 0)}px`
);
</script>

<template>
  <DnDProvider>
    <div class="table-container">
        <TableToolbar
            :columns="columnsConfig"
            :hidden-columns="tableStatus.hiddenColumns"
            :global-search="searchTerm"
            @g-search="gSearch"
            @toggle-column="(key) => { const i = tableStatus.hiddenColumns.indexOf(key); i === -1 ? tableStatus.hiddenColumns.push(key) : tableStatus.hiddenColumns.splice(i, 1); }"
        />
        <div v-if="isLoading" class="table-wrapper">
            <Loading :column-count="columnsConfig.length" :row-count="6" />
        </div>
        <div v-else class="table-wrapper">
            <div class="table-inner" :style="{ width: tableWidth }">
            <TableHead
                :columns="visibleColumns"
                :grid-template="gridTemplate"
                :draggable="draggableColumns"
                @sort="sort"
                @reorder="(keys) => reorderColumns(keys)"
                @dragging="isDragging = $event"
            />
            <Loading v-if="isDragging" :column-count="visibleColumns.length" :row-count="6" />
            <DynamicScroller
                v-else
                class="scroller"
                :items="paginatedData"
                :min-item-size="45"
                key-field="id"
            >
                <template #default="{ item, index, active }">
                    <DynamicScrollerItem :item="item" :active="active" :data-index="index">
                        <TableRow :row="item" :columns="visibleColumns" :grid-template="gridTemplate">
                            <template v-for="(_, name) in $slots" #[name]="slotProps">
                                <slot :name="name" v-bind="slotProps" />
                            </template>
                        </TableRow>
                    </DynamicScrollerItem>
                </template>
            </DynamicScroller>
            </div>
        </div>
        <TableFooter
            :page="page"
            :page-size="pageSize"
            :total-pages="totalPages"
            :data-size="filteredData.length"
            @update:page-size="(val: number) => pageSize = val"
            @prev="prev"
            @next="next"
        />
    </div>
  </DnDProvider>
</template>

<style scoped>
.table-container {
    display: flex;
    flex-direction: column;
    height: 80vh;
}

.table-wrapper {
    flex: 1;
    overflow-x: auto;
    overflow-y: hidden;
    min-width: 0;
}

.table-inner {
    display: flex;
    flex-direction: column;
    height: 100%;
}

.scroller {
    flex: 1;
    min-height: 0;
}
</style>
