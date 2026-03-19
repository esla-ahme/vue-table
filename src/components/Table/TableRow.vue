<script setup lang="ts">
import type { IColumn } from '../../types/column';
import TableCell from './TableCell.vue';

defineProps<{
  row: Record<string, any>;
  columns: IColumn[];
  gridTemplate: string;
}>();
</script>

<template>
  <div class="table-row" :style="{ gridTemplateColumns: gridTemplate }">
    <TableCell v-for="column in columns" :key="column.key" :value="row[column.key]">
      <template v-if="$slots[`cell-${column.key}`]" #default="slotProps">
        <slot :name="`cell-${column.key}`" v-bind="slotProps" :row="row" :column="column" />
      </template>
    </TableCell>
  </div>
</template>

<style scoped>
.table-row {
  display: grid;
  width: 100%;
}
.table-row:hover {
  background: var(--accent-bg);
}
</style>
