<script setup lang="ts">
import { ref } from 'vue';
import type { IColumn } from './types/column';
import Table from './components/Table/Table.vue';

const data = ref(
    [
        { name: 'John Doe', age: 30, dob: '1993-01-01', isActive: true },
        { name: 'Jane Smith', age: 25, dob: '1998-05-15', isActive: false },
        { name: 'Alice Johnson', age: 28, dob: '1995-09-20', isActive: true },
        { name: 'Bob Brown', age: 35, dob: '1988-03-10', isActive: false },
        { name: 'Charlie Davis', age: 22, dob: '2001-07-30', isActive: true },
        
    ]
);

    const config: IColumn[] = [
        { title: 'Name', key: 'name', type: 'string' },
        { title: 'Age', key: 'age', type: 'number' },
        { title: 'Date of Birth', key: 'dob', type: 'date' },
        { title: 'Active', key: 'isActive', type: 'boolean' },
    ];

    const isLoading = ref(true);


    // Simulate data loading
    setTimeout(() => {
        isLoading.value = false;
    }, 2000);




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