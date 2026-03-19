<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { IColumn } from './types/column';
import Table from './components/Table/Table.vue';
import getData from './utils/getData';

const STORAGE_KEY = 'vue-table-data';
const PREFS_KEY = 'vue-table-preferences';

const data = ref<Record<string, any>[]>([]);
const isLoading = ref(true);

const config: IColumn[] = [
    { title: 'ID', key: 'id', type: 'number' },
    { title: 'Name', key: 'name', type: 'string' },
    { title: 'Experience', key: 'experience', type: 'number' },
    { title: 'Date of Birth', key: 'dob', type: 'date' },
    { title: 'Active', key: 'isActive', type: 'boolean' },
    { title: 'Bio', key: 'bio', type: 'string' },
    { title: 'Favorite Book', key: 'favoriteBook', type: 'string' },
    { title: 'Nationality', key: 'nationality', type: 'string' },
];

const loadData = () => {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
        data.value = JSON.parse(cached);
        isLoading.value = false;
    } else {
        setTimeout(() => {
            data.value = getData(10000);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data.value));
            isLoading.value = false;
        }, 1000);
    }
};

const regenerate = () => {
    isLoading.value = true;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(PREFS_KEY);
    setTimeout(() => {
        data.value = getData(10000);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data.value));
        isLoading.value = false;
    }, 2000);
};

onMounted(loadData);
</script>

<template>
  <h1>Vue Table</h1>
    <div class="app-container">
        <div class="app-toolbar">
            <button class="regen-btn" @click="regenerate">
                <i class="pi pi-refresh"></i> Regenerate Data
            </button>
        </div>
        <Table :columns-config="config" :data="data" :is-loading="isLoading" :draggable-columns="true">
            <template #cell-isActive="{ value }">
                <span :style="{ color: value ? 'green' : 'red' }">{{ value ? '● Active' : '● Inactive' }}</span>
            </template>
            <template #cell-experience="{ value }">
                <span>{{ value }} yrs</span>
            </template>
        </Table>
    </div>
</template>

<style scoped>
.app-container {
    padding: 20px;
    font-family: Arial, sans-serif;
}
.app-toolbar {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 8px;
}
.regen-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 28px;
    padding: 0 12px;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--bg);
    color: var(--text-h);
    font-size: 12px;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s;
}
.regen-btn:hover {
    border-color: var(--accent);
    background: var(--accent-bg);
    color: var(--accent);
}
</style>
