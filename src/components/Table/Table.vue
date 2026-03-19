<script setup lang="ts">
import { reactive, toRef } from 'vue';
import type { TableProps, TableStatus } from '../../types/table';
import Loading from '../Loading.vue';
import TableHead from './TableHead.vue';
import TableBody from './TableBody.vue';
import TableToolbar from './TableToolbar.vue';
import { useSort } from '../../composables/useSort';


const props = defineProps<TableProps>();
const tableStatus: TableStatus = reactive({
    page: 1,
    pageSize: 10,
    hiddenColumns: [],
    globalSearch: '',
    columnSearch: {},
});

const { sortedData, sort } = useSort(
    toRef(props, 'data'),
    toRef(props, 'columnsConfig')
);

const toggleColumn = (key: string) => {
    const index = tableStatus.hiddenColumns.indexOf(key);
    if (index === -1) {
        tableStatus.hiddenColumns.push(key);
    } else {
        tableStatus.hiddenColumns.splice(index, 1);
    }
};
</script>
<template>
    <div class="table-container">
        <TableToolbar :columns="columnsConfig" :hidden-columns="tableStatus.hiddenColumns" @toggle-column="toggleColumn" />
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