<script setup lang="ts">
defineProps<{
  page: number;
  pageSize: number;
  totalPages: number;
  dataSize: number;
}>();

defineEmits<{
  (e: 'update:pageSize', value: number): void;
  (e: 'prev'): void;
  (e: 'next'): void;
}>();
</script>

<template>
  <div class="footer">
    <span>Total: {{ dataSize }}</span>
    <div class="footer__right">
      <select :value="pageSize" @change="$emit('update:pageSize', Number(($event.target as HTMLSelectElement).value))">
        <option :value="10">10</option>
        <option :value="50">50</option>
        <option :value="100">100</option>
        <option :value="1000">1000</option>
      </select>
      <div class="pagination">
        <button :disabled="page <= 1" @click="$emit('prev')"><i class="pi pi-chevron-left"></i></button>
        <span>Page {{ page }} of {{ totalPages }}</span>
        <button :disabled="page >= totalPages" @click="$emit('next')"><i class="pi pi-chevron-right"></i></button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.footer {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
  gap: 8px;
  border-top: 1px solid var(--border);
}

.footer__right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
}

.footer select,
.pagination button {
  height: 28px;
  box-sizing: border-box;
  padding: 0 8px;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: var(--bg);
  color: var(--text-h);
  font-size: 12px;
  outline: none;
  cursor: pointer;
  flex: 0 0 auto;
  width: auto;
  transition: border-color 0.2s, background 0.2s;
}

.footer select:focus {
  border-color: var(--accent);
}

.footer span {
  font-size: 12px;
  line-height: 28px;
  color: var(--text);
  flex: 0 0 auto;
}

.pagination {
  display: flex;
  align-items: center;
  gap: 6px;
}

.pagination button:hover:not(:disabled) {
  border-color: var(--accent);
  background: var(--accent-bg);
}

.pagination button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
