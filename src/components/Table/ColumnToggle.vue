<script setup lang="ts">
import { ref } from 'vue';
import type { IColumn } from '../../types/column';

defineProps<{
  columns: IColumn[];
  hiddenColumns: string[];
}>();

defineEmits<{
  (e: 'toggleColumn', key: string): void;
}>();

const open = ref(false);

const onFocusOut = (e: FocusEvent) => {
  if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node)) {
    open.value = false;
  }
};
</script>

<template>
  <div class="col-toggle" @focusout="onFocusOut">
    <button class="col-toggle__btn" @click="open = !open">
      Columns <i class="pi pi-chevron-down"></i>
    </button>
    <div v-if="open" class="col-toggle__dropdown">
      <label v-for="column in columns" :key="column.key" class="col-toggle__item">
        <input
          type="checkbox"
          :checked="!hiddenColumns.includes(column.key)"
          @change="$emit('toggleColumn', column.key)"
        />
        {{ column.title }}
      </label>
    </div>
  </div>
</template>

<style scoped>
.col-toggle {
  position: relative;
  flex: 0 0 auto;
}
.col-toggle__btn {
  height: 28px;
  box-sizing: border-box;
  padding: 0 10px;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: var(--bg);
  color: var(--text-h);
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.2s;
}
.col-toggle__btn:hover {
  border-color: var(--accent);
}
.col-toggle__dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  z-index: 1000;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 4px 0;
  min-width: 150px;
  max-height: 220px;
  overflow-y: auto;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
}
.col-toggle__item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  font-size: 12px;
  color: var(--text-h);
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
}
.col-toggle__item:hover {
  background: var(--accent-bg);
}
.col-toggle__item input[type="checkbox"] {
  width: 13px;
  height: 13px;
  accent-color: var(--accent);
  cursor: pointer;
  flex-shrink: 0;
}
</style>
