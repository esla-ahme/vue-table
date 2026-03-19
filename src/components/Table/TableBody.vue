<script setup lang="ts">
import type { IColumn } from '../../types/column';

defineProps<{
  rows: Record<string, any>[];
  columns: IColumn[];
    hiddenColumns: string[];
}>();
</script>
<template>
    <tbody>
        <tr v-for="(row, rowIndex) in rows" :key="rowIndex" v-show="!hiddenColumns.includes(columns[0].key) || row[columns[0].key] !== undefined">
            <td v-for="column in columns" :key="column.key">{{ row[column.key] }}</td>
        </tr>
    </tbody>
</template>
