<script setup lang="ts">
import type { IColumn } from '../../types/column';

defineProps<{
  columns: IColumn[];
  hiddenColumns: string[];
  dataSize: number;
  globalSearch:string;
}>();

defineEmits<{
  (event: 'gSearch', globalSearch: string,



  ): void;

}>();
</script>
<template>
    <div class="toolbar">
        <input placeholder="3 chars to Search..." :value="globalSearch" @input="$emit('gSearch', ($event.target as HTMLInputElement).value)" />
        <select>
            <option disabled value="">Columns</option>
            <option v-for="column in columns" :key="column.key" >
                {{ hiddenColumns.includes(column.key) ? '○' : '●' }} {{ column.title }}
            </option>
        </select>
        <select>
            <option disabled value="">Rows per page</option>
            <option>10</option>
            <option>50</option>
            <option>100</option>
            <option>1000</option>
        </select>
        <span>Total: {{ dataSize }}</span>
        <div class="pagination">
            <button>&lt;</button>
            <span>Page 1 of 10</span>
            <button>&gt;</button>
        </div>
        <button>Save Filter</button>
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
    overflow-x: auto;
    border-bottom: 1px solid var(--border);
}

.toolbar input,
.toolbar select,
.toolbar button,
.pagination button {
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
.toolbar input { cursor: text; }
.toolbar input:focus,
.toolbar select:focus {
    border-color: var(--accent);
}

.toolbar span {
    font-size: 12px;
    line-height: 28px;
    color: var(--text);
    flex: 0 0 auto;
}

.pagination {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 6px;
    flex: 0 0 auto;
}
.pagination button:hover {
    border-color: var(--accent);
    background: var(--accent-bg);
}

.toolbar > button {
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
