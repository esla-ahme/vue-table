<script setup lang="ts">
import { reactive, toRef } from 'vue';
import type { TableProps, TableStatus } from '../../types/table';
import Loading from '../Loading.vue';
import TableHead from './TableHead.vue';
import TableBody from './TableBody.vue';
import TableToolbar from './TableToolbar.vue';
import { useSort } from '../../composables/useSort';
import { useGlobalSearch } from '../../composables/useGlobalSearch';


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





</script>
<template>
    <div class="table-container">
        <TableToolbar :columns="columnsConfig" :hidden-columns="tableStatus.hiddenColumns" :data-size="props.data.length" :globalSearch="searchTerm" @gSearch="gSearch" />
        <div v-if="isLoading">
            <Loading :column-count="columnsConfig.length" :row-count="6" />
        </div>
        <table v-else class="table">
           <TableHead :columns="columnsConfig" @sort="sort"  :hidden-columns="tableStatus.hiddenColumns"/>
            <TableBody :rows="sortedData" :columns="columnsConfig" :hidden-columns="tableStatus.hiddenColumns" />
        </table>
    </div>
</template> 
<style scoped>
</style>