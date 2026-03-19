<script setup lang="ts">
import { computed, ref } from 'vue';
import { makeDraggable } from '@vue-dnd-kit/core';
import type { IColumn } from '../../types/column';

const props = defineProps<{
  column: IColumn;
  index: number;
  columns: IColumn[];
  draggableCol?: boolean;
  isDragOver?: boolean;
}>();

const emit = defineEmits<{
  (e: 'sort', key: string): void;
  (e: 'dragging', val: boolean): void;
  (e: 'cell-hover', key: string | null): void;
}>();

const cellRef = ref<HTMLElement | null>(null);
const disabled = computed(() => !props.draggableCol);

const { isDragging } = makeDraggable(
  cellRef,
  {
    disabled,
    dragHandle: '.drag-handle',
    events: {
      onSelfDragStart: () => emit('dragging', true),
      onSelfDragEnd: () => emit('dragging', false),
      onSelfDragCancel: () => emit('dragging', false),
      onHover: () => emit('cell-hover', props.column.key),
      onLeave: () => emit('cell-hover', null),
    },
  },
  () => [props.index, props.columns]
);
</script>

<template>
  <div
    ref="cellRef"
    class="table-head__cell"
    :class="{
      'is-drag-over': isDragOver,
      'is-dragging': draggableCol && isDragging,
    }"
  >
    <i v-if="draggableCol" class="pi pi-bars drag-handle" @click.stop></i>
    <span>{{ column.title }}</span>
    <div class="table-head__sort" @click.stop="$emit('sort', column.key)">
      <i class="pi pi-angle-up"></i>
      <i class="pi pi-angle-down"></i>
    </div>
  </div>
</template>

<style scoped>
.table-head__cell {
  display: flex;
  align-items: center;
  padding: 8px;
  font-weight: 600;
  font-size: 13px;
  color: var(--text-h);
  white-space: nowrap;
  user-select: none;
  transition: background 0.15s, border 0.15s;
}
.table-head__cell.is-drag-over {
  background: var(--accent-bg);
  border-left: 2px solid var(--accent);
}
.table-head__cell.is-dragging {
  opacity: 0.35;
}
.drag-handle {
  margin-right: 6px;
  cursor: grab;
  color: var(--text);
  font-size: 11px;
  opacity: 0.5;
}
.drag-handle:hover {
  opacity: 1;
  color: var(--accent);
}
.drag-handle:active {
  cursor: grabbing;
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
