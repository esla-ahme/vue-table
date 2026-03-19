<script setup lang="ts">
import { ref } from 'vue';
import type { IColumn } from '../../types/column';
import ColumnToggle from './ColumnToggle.vue';

defineProps<{
  columns: IColumn[];
  hiddenColumns: string[];
  globalSearch: string;
}>();

const emit = defineEmits<{
  (e: 'gSearch', value: string): void;
  (e: 'toggleColumn', key: string): void;
  (e: 'savePreferences'): void;
}>();

const saved = ref(false);

const onSave = () => {
  emit('savePreferences');
  saved.value = true;
  setTimeout(() => { saved.value = false; }, 2000);
};
</script>

<template>
    <div class="toolbar">
        <input placeholder="3 chars to Search..." :value="globalSearch" @input="$emit('gSearch', ($event.target as HTMLInputElement).value)" />
    <ColumnToggle :columns="columns" :hidden-columns="hiddenColumns" @toggle-column="$emit('toggleColumn', $event)" />
        <div class="tooltip-wrap">
            <button @click="onSave" :class="['save-btn', { saved }]">
                <i :class="saved ? 'pi pi-check' : 'pi pi-save'"></i>
                {{ saved ? 'Saved!' : 'Save Preferences' }}
            </button>
            <div class="tooltip">Saves column order, visibility,<br>sort and rows per page</div>
        </div>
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
.toolbar > button,
.save-btn {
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
    transition: border-color 0.2s, background 0.2s, color 0.2s;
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

.toolbar > button:not(.col-toggle__btn),
.save-btn {
    border-color: var(--accent-border);
    background: var(--accent-bg);
    color: var(--accent);
    padding: 0 12px;
}
.toolbar > button:hover,
.save-btn:hover {
    background: var(--accent);
    color: #fff;
    border-color: var(--accent);
}
.save-btn.saved {
    border-color: #22c55e;
    background: #f0fdf4;
    color: #16a34a;
    pointer-events: none;
}

.tooltip-wrap {
    position: relative;
    flex: 0 0 auto;
}
.tooltip {
    display: none;
    position: absolute;
    bottom: calc(100% + 6px);
    right: 0;
    background: var(--text-h);
    color: var(--bg);
    font-size: 11px;
    line-height: 1.5;
    padding: 6px 10px;
    border-radius: 6px;
    white-space: nowrap;
    pointer-events: none;
    z-index: 100;
    box-shadow: var(--shadow);
}
.tooltip::after {
    content: '';
    position: absolute;
    top: 100%;
    right: 14px;
    border: 5px solid transparent;
    border-top-color: var(--text-h);
}
.tooltip-wrap:hover .tooltip {
    display: block;
}
</style>
