<script setup lang="ts">
import { computed, ref } from 'vue';

const props = defineProps<{
  value: any;
}>();

const LIMIT = 50;
const expanded = ref(false);

const text = computed(() => String(props.value ?? ''));
const isTruncated = computed(() => text.value.length > LIMIT);
const displayed = computed(() =>
  isTruncated.value && !expanded.value ? text.value.slice(0, LIMIT) + '…' : text.value
);
</script>

<template>
  <div class="table-cell">
    <slot :value="value" :displayed="displayed" :is-truncated="isTruncated" :expanded="expanded" :toggle="() => expanded = !expanded">
      {{ displayed }}
      <button v-if="isTruncated" class="table-cell__toggle" @click="expanded = !expanded">
        {{ expanded ? 'less' : 'more' }}
      </button>
    </slot>
  </div>
</template>

<style scoped>
.table-cell {
  padding: 8px;
  border-top: 1px solid var(--border);
  text-align: left;
  overflow: hidden;
  display: flex;
  align-items: center;
  font-size: 13px;
  color: var(--text-h);
}
.table-cell__toggle {
  margin-left: 4px;
  background: none;
  border: none;
  color: var(--accent);
  font-size: 11px;
  cursor: pointer;
  padding: 0;
  white-space: nowrap;
  display: 'inline'; 
  float: left;
}
.table-cell__toggle:hover {
  text-decoration: underline;
}
</style>
