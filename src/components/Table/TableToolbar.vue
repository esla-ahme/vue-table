<script setup lang="ts">
import type { IColumn } from '../../types/column';
import ColumnToggle from './ColumnToggle.vue';

defineProps<{
  columns: IColumn[];
  hiddenColumns: string[];
  globalSearch: string;
}>();

defineEmits<{
  (e: 'gSearch', value: string): void;
  (e: 'toggleColumn', key: string): void;
}>();

</script>
<template>
    <div class="toolbar">
        <input placeholder="3 chars to Search..." :value="globalSearch" @input="$emit('gSearch', ($event.target as HTMLInputElement).value)" />
        
    <!-- column visibility -->
    <ColumnToggle :columns="columns" :hidden-columns="hiddenColumns" @toggle-column="$emit('toggleColumn', $event)" />
        <button><i class="pi pi-save"></i> Save Filter</button>
</div>
</template>
<style scoped>
.toolbar {
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 8px 0;
    margin-bottom: 8px;
    gap: 8px;
    flex-wrap: nowrap;
    overflow: visible;
    border-bottom: 1px solid var(--border);
}

.toolbar > input,
.toolbar select,
.toolbar > .pagination button,
.toolbar > button {
    display: inline-box;
    height: 28px;
    box-sizing: border-box;
    padding: 0 8px;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--bg);
    color: var(--text-h);
    font-size: 12px;
    line-height: 1;
    outline: none;
    cursor: pointer;
    flex: 0 0 auto;
    width: auto;
    transition: border-color 0.2s, background 0.2s;
}
.toolbar > input { cursor: text; }
.toolbar > input:focus,
.toolbar select:focus {
    border-color: var(--accent);
}

.toolbar span {
    font-size: 12px;
    line-height: 28px;
    color: var(--text);
    flex: 0 0 auto;
}


.toolbar > button:not(.col-toggle__btn) {
    border-color: var(--accent-border);
    background: var(--accent-bg);
    color: var(--accent);
    padding: 0 12px;
}
.toolbar > button:hover {
    background: var(--accent);
    color: #fff;
    border-color: var(--accent);
}
</style>
