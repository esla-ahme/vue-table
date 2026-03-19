<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { IColumn } from './types/column';
import Table from './components/Table/Table.vue';
import getData from './utis/getData';

const data = ref<Record<string, any>[]>(
  []
);

    const config: IColumn[] = [
        { title: 'Name', key: 'name', type: 'string' },
        { title: 'Age', key: 'age', type: 'number' },
        { title: 'Date of Birth', key: 'dob', type: 'date' },
        { title: 'Active', key: 'isActive', type: 'boolean' },
    ];

    const isLoading = ref(true);

    onMounted(() => {
        setTimeout(() => {
            data.value = getData(100);
            isLoading.value = false;
        }, 2000);
    });


</script>

<template>
  <h1>Vue Table</h1>
    <div class="app-container">
        <Table :columns-config="config" :data="data" :is-loading="isLoading" />
    </div>
</template>

<style scoped>
.app-container {
    padding: 20px;
    font-family: Arial, sans-serif;
}
</style>