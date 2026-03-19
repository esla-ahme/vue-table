<script setup lang="ts">
import type { IColumn } from '../../types/column';

defineProps<{
  rows: Record<string, any>[];
  columns: IColumn[];
}>();
</script>
<template>
    <tbody>
        <tr v-for="(row, rowIndex) in rows" :key="rowIndex">
            <td v-for="column in columns" :key="column.key">{{ row[column.key] }}</td>
        </tr>
    </tbody>
</template>
