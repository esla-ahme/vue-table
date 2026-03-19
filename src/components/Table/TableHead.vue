<script setup lang="ts">
import type { IColumn } from '../../types/column';


// receive columnsConfig as prop

defineProps<{
  columns: IColumn[];
  hiddenColumns: string[];
  
}>();

defineEmits<{
  (event: 'sort', columnKey: string): void;
}>();

</script>
<template>
    <thead>
        <tr>
            <th class="table_head" v-for="column in columns" :key="column.key" v-show="!hiddenColumns.includes(column.key)">
                <span>{{ column.title }}</span>
                <!-- up/down arrow-->
                <div @click="$emit('sort', column.key)"  style="display: inline-flex; flex-direction: column; margin-left: 5px; cursor: pointer;">
                <span class="table_head_sort">▲</span>
                <span class="table_head_sort">▼</span> 
                </div>
            </th>
        </tr>
    </thead>
</template>
<style scoped>
.table_head {
    padding: 12px 16px;
    text-align: left;
    font-weight: 600;
}
.table_head_sort {
    font-size: 12px;
    margin-left: 5px;
    color: var(--text-secondary);
}
</style>