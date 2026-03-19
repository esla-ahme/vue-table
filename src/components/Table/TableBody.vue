<script setup lang="ts">
import type { IColumn } from '../../types/column';
import TableCell from './TableCell.vue';

defineProps<{
  rows: Record<string, any>[];
  columns: IColumn[];
}>();
</script>
<template>
    <tbody>
        <tr v-for="(row, rowIndex) in rows" :key="rowIndex">
            <TableCell v-for="column in columns" :key="column.key" :value="row[column.key]" />
        </tr>
    </tbody>
</template>
