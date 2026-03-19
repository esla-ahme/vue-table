<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { IColumn } from './types/column';
import Table from './components/Table/Table.vue';
import getData from './utils/getData';

const data = ref<Record<string, any>[]>(
  []
);
//{ id, name: 'John Doe', experience: 10, dob: '1993-01-01', isActive: true },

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

    const isLoading = ref(true);

    onMounted(() => {
        setTimeout(() => {
            data.value = getData(10000);
            isLoading.value = false;
        }, 2000);
    });


</script>

<template>
  <h1>Vue Table</h1>
    <div class="app-container">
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
</style>