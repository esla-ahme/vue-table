<script setup lang="ts">
import { computed, reactive } from 'vue';
import type { TableProps, TableStatus } from '../../types/table';
import Loading from '../Loading.vue';
import TableHead from './TableHead.vue';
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
        <div v-if="isLoading">
            <Loading :column-count="columnsConfig.length" :row-count="6" />
        </div>
        <table v-else class="table">
           <TableHead :columns="columnsConfig" @sort="sort"  :hidden-columns="tableStatus.hiddenColumns"/>
            <tbody>
                <tr v-for="(row, rowIndex) in sortedData" :key="rowIndex">
                    <td v-for="column in columnsConfig" :key="column.key">{{ row[column.key] }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template> 
<style scoped>
</style>