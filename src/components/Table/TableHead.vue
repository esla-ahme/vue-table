<script setup lang="ts">
import { ref, computed } from 'vue';
import { makeDroppable } from '@vue-dnd-kit/core';
import type { IDragEvent } from '@vue-dnd-kit/core';
import type { IColumn } from '../../types/column';
import TableHeadCell from './TableHeadCell.vue';

const props = defineProps<{
  columns: IColumn[];
  gridTemplate: string;
  draggable?: boolean;
}>();

const emit = defineEmits<{
  (event: 'sort', columnKey: string): void;
  (event: 'reorder', newKeys: string[]): void;
  (event: 'dragging', value: boolean): void;
}>();

const headRef = ref<HTMLElement | null>(null);
const hoveredKey = ref<string | null>(null);
const disabled = computed(() => !props.draggable);

makeDroppable(
  headRef,
  {
    disabled,
    events: {
      onDrop: (event: IDragEvent) => {
        const result = event.helpers.suggestSort('horizontal');
        if (result) {
          emit('reorder', (result.targetItems as IColumn[]).map(c => c.key));
        }
        hoveredKey.value = null;
      },
      onLeave: () => {
        hoveredKey.value = null;
      },
    },
  },
  () => props.columns
);

const onCellHover = (key: string | null) => {
  if (key !== null) hoveredKey.value = key;
};
</script>

<template>
  <div ref="headRef" class="table-head" :style="{ gridTemplateColumns: gridTemplate }">
    <TableHeadCell
      v-for="(column, index) in columns"
      :key="column.key"
      :column="column"
      :index="index"
      :columns="columns"
      :draggable-col="draggable"
      :is-drag-over="draggable && hoveredKey === column.key"
      @sort="$emit('sort', $event)"
      @dragging="$emit('dragging', $event)"
      @cell-hover="onCellHover"
    />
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
</style>
