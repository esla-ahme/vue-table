<script setup lang="ts">
// this component i have created with ai 
interface Props {
  columnCount?: number;
  rowCount?: number;
}

withDefaults(defineProps<Props>(), {
  columnCount: 5,
  rowCount: 6,
});

const rows = (length: number) => Array.from({ length }, (_, i) => i);
const cols = (length: number) => Array.from({ length }, (_, i) => i);
</script>

<template>
  <div class="skeleton-table">
    <table class="skeleton-table-element">
      <thead>
        <tr>
          <th v-for="i in cols(columnCount)" :key="`header-${i}`">
            <div class="skeleton-header"></div>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows(rowCount)" :key="`row-${row}`">
          <td v-for="col in cols(columnCount)" :key="`cell-${row}-${col}`">
            <div class="skeleton-cell"></div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.skeleton-table {
  width: 100%;
  overflow: hidden;
}

.skeleton-table-element {
  width: 100%;
  border-collapse: collapse;
}

.skeleton-table-element thead tr {
  border-bottom: 1px solid var(--border);
}

.skeleton-table-element th {
  padding: 12px 16px;
  text-align: left;
  font-weight: 600;
}

.skeleton-table-element td {
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
}

.skeleton-header {
  height: 16px;
  border-radius: 4px;
  background: linear-gradient(
    90deg,
    var(--code-bg) 25%,
    var(--accent-bg) 50%,
    var(--code-bg) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 2s infinite;
}

.skeleton-cell {
  height: 14px;
  border-radius: 4px;
  background: linear-gradient(
    90deg,
    var(--code-bg) 25%,
    var(--accent-bg) 50%,
    var(--code-bg) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}
</style>
