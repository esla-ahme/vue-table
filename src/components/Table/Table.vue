<script setup lang="ts">
import { computed, reactive } from 'vue';
import type { TableProps, TableStatus } from '../../types/table';
import Loading from '../Loading.vue';
import TableHead from './TableHead.vue';
import TableBody from './TableBody.vue';
import TableToolbar from './TableToolbar.vue';
import sortData from '../../utis/sort';


const props = defineProps<TableProps>();
const tableStatus: TableStatus = reactive({
    page:1,
    pageSize:10,
    sortKey:'',
    sortDirection:'asc',
    hiddenColumns:[],
    
})
const sortedData = computed(() => {
    if(!tableStatus.sortKey) return props.data;
    return sortData(props.data, tableStatus.sortKey, tableStatus.sortDirection, props.columnsConfig.find(col => col.key === tableStatus.sortKey)?.type || 'string');
})

const toggleColumn = (key: string) => {
    const index = tableStatus.hiddenColumns.indexOf(key);
    if (index === -1) {
        tableStatus.hiddenColumns.push(key);
    } else {
        tableStatus.hiddenColumns.splice(index, 1);
    }
};

const sort = (columnKey: string) => {
    // Implement sorting logic here
    // no sort=> asc => desc => no sort
    if(tableStatus.sortKey === columnKey){
        if(tableStatus.sortDirection === 'asc'){
            tableStatus.sortDirection = 'desc';
        }else if(tableStatus.sortDirection === 'desc'){
            tableStatus.sortKey = '';
            tableStatus.sortDirection = 'asc';
        }else{
            tableStatus.sortDirection = 'asc';
        }
    }else{
        tableStatus.sortKey = columnKey;
        tableStatus.sortDirection = 'asc';  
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