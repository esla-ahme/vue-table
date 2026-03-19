<script setup lang="ts">
import type { TableProps } from '../../types/table';
import Loading from '../Loading.vue';

defineProps<TableProps>();
</script>
<template>
    <div class="table-container">
        <div v-if="isLoading">
            <Loading :column-count="columnsConfig.length" :row-count="6" />
        </div>
        <table v-else class="table">
            <thead>
                <tr>
                    <th v-for="column in columnsConfig" :key="column.key">{{ column.title }}</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(row, rowIndex) in data" :key="rowIndex">
                    <td v-for="column in columnsConfig" :key="column.key">{{ row[column.key] }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template> 
<style scoped>
</style>