<script setup lang="ts">
import { computed, reactive, toRef } from 'vue';
import type { TableProps, TableStatus } from '../../types/table';
import Loading from '../Loading.vue';
import TableHead from './TableHead.vue';
import TableBody from './TableBody.vue';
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


const { filteredData, gSearch, searchTerm } = useGlobalSearch(toRef(props, 'data'));

const { sortedData, sort } = useSort(
    filteredData,
    toRef(props, 'columnsConfig')
);

const { page, pageSize, totalPages, paginatedData, next, prev } = usePagination(sortedData);

const visibleColumns = computed(() =>
    props.columnsConfig.filter(col => !tableStatus.hiddenColumns.includes(col.key))
);





</script>
<template>
    <div class="table-container">
        <TableToolbar
            :columns="columnsConfig"
            :hidden-columns="tableStatus.hiddenColumns"
            :global-search="searchTerm"
            @g-search="gSearch"
            @toggle-column="(key) => { const i = tableStatus.hiddenColumns.indexOf(key); i === -1 ? tableStatus.hiddenColumns.push(key) : tableStatus.hiddenColumns.splice(i, 1); }"
        />
        <div v-if="isLoading">
            <Loading :column-count="columnsConfig.length" :row-count="6" />
        </div>
        <table v-else class="table">
           <TableHead :columns="visibleColumns" @sort="sort" />
            <TableBody :rows="paginatedData" :columns="visibleColumns" />
        </table>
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
</template> 
<style scoped>
</style>