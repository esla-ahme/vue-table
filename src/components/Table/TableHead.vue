<script setup lang="ts">
import type { IColumn } from '../../types/column';

defineProps<{
  columns: IColumn[];
  gridTemplate: string;
}>();

defineEmits<{
  (event: 'sort', columnKey: string): void;
}>();
</script>

<template>
  <div class="table-head" :style="{ gridTemplateColumns: gridTemplate }">
    <div class="table-head__cell" v-for="column in columns" :key="column.key">
      <span>{{ column.title }}</span>
      <div class="table-head__sort" @click="$emit('sort', column.key)">
        <i class="pi pi-angle-up"></i>
        <i class="pi pi-angle-down"></i>
      </div>
    </div>
  </div>
</template>

<style scoped>
.table-head {
  display: grid;
  position: sticky;
  top: 0;
  z-index: 1;
  background: var(--bg);
  border-bottom: 2px solid var(--border);
  width: 100%;
}
.table-head__cell {
  display: flex;
  align-items: center;
  padding: 8px;
  font-weight: 600;
  font-size: 13px;
  color: var(--text-h);
  white-space: nowrap;
}
.table-head__sort {
  display: inline-flex;
  flex-direction: column;
  margin-left: 6px;
  cursor: pointer;
  font-size: 10px;
  color: var(--text);
  line-height: 1;
  gap: 1px;
}
.table-head__sort:hover {
  color: var(--accent);
}
</style>
