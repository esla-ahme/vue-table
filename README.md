# Vue Table

A reusable, feature-rich data table built with Vue 3 and the Composition API.

## Features

- **Virtual scrolling** — handles 10,000+ rows smoothly via `vue-virtual-scroller`
- **Global search** — filters across all columns (debounced, 3-char minimum)
- **Sorting** — click any column header to sort asc / desc / clear
- **Pagination** — configurable rows per page (10 / 50 / 100 / 1000)
- **Column visibility** — toggle columns on/off via dropdown
- **Column reordering** — drag the handle icon to reorder columns
- **Custom cell rendering** — named slots per column (`#cell-{key}`)
- **Save Preferences** — persists column order, visibility, sort and rows per page to `localStorage`
- **Dynamic column widths** — auto-sized from data content (capped at 30 chars)

## Stack

- Vue 3 + TypeScript
- `vue-virtual-scroller` — virtual scrolling
- `@vue-dnd-kit/core` — drag and drop column reorder
- `primeicons` — icons

## Project Structure

```
src/
├── components/Table/
│   ├── Table.vue          # Main orchestrator
│   ├── TableHead.vue      # Sticky header + drop zone
│   ├── TableHeadCell.vue  # Draggable column cell
│   ├── TableRow.vue       # Single data row
│   ├── TableCell.vue      # Cell with truncation + slots
│   ├── TableToolbar.vue   # Search, column toggle, save prefs
│   ├── TableFooter.vue    # Pagination controls
│   └── ColumnToggle.vue   # Column visibility dropdown
├── composables/
│   ├── useSort.ts
│   ├── useGlobalSearch.ts
│   ├── usePagination.ts
│   ├── useColumnOrder.ts
│   └── usePreferences.ts
└── App.vue                # Demo with 10k generated rows
```

## Usage

```vue
<Table
  :columns-config="config"
  :data="data"
  :is-loading="false"
  :draggable-columns="true"
>
  <template #cell-status="{ value }">
    <span>{{ value ? 'Active' : 'Inactive' }}</span>
  </template>
</Table>
```

### Column config

```ts
interface IColumn {
  title: string;
  key: string;
  type: 'string' | 'number' | 'boolean' | 'date';
  nullable?: boolean;
  width?: number; // optional fixed px width
}
```

## Setup

```bash
npm install
npm run dev
```
