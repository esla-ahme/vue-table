declare module 'vue-virtual-scroller' {
  import type { DefineComponent } from 'vue';

  export const RecycleScroller: DefineComponent<{
    items: any[];
    itemSize: number | null;
    keyField?: string;
    direction?: 'vertical' | 'horizontal';
    buffer?: number;
    pageMode?: boolean;
    prerender?: number;
    emitUpdate?: boolean;
    minItemSize?: number;
  }>;

  export const DynamicScroller: DefineComponent<{
    items: any[];
    minItemSize: number;
    keyField?: string;
    direction?: 'vertical' | 'horizontal';
    buffer?: number;
    pageMode?: boolean;
    prerender?: number;
    emitUpdate?: boolean;
  }>;

  export const DynamicScrollerItem: DefineComponent<{
    item: any;
    active: boolean;
    sizeDependencies?: any[];
    watchData?: boolean;
    tag?: string;
    emitResize?: boolean;
  }>;
}
