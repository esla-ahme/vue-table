import { computed, type Ref } from "vue";
import debounce from "../utils/debounce";

// ✅
export function useGlobalSearch(data: Ref<Record<string, any>[]>, searchTerm: Ref<string>) {
    const gSearch = debounce((term: string) => {
         if (!term || term.length < 3) return;
        searchTerm.value = term; 
    }, 300);

    const filteredData = computed(() => {
        const lower = searchTerm.value.toLowerCase();
        return data.value.filter(row =>
            Object.values(row).some(value => {
                if (value === null || value === undefined) return false;
                return String(value).toLowerCase().includes(lower);
            })
        );
    });

    return { filteredData, gSearch };
}
