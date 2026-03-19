import { computed, ref, type Ref } from "vue";
import debounce from "../utils/debounce";

export function useGlobalSearch(data: Ref<Record<string, any>[]>) {
    const searchTerm = ref('');

    const setSearch = debounce((term: string) => {
        searchTerm.value = term;
    }, 300);

    const gSearch = (term: string) => {
        if (term.length >= 3) {
            setSearch(term);
        } else {
            searchTerm.value = '';
        }
    };

    const filteredData = computed(() => {
        if (!searchTerm.value) return data.value;
        const lower = searchTerm.value.toLowerCase();
        return data.value.filter(row =>
            Object.values(row).some(value => {
                if (value === null || value === undefined) return false;
                return String(value).toLowerCase().includes(lower);
            })
        );
    });

    return { filteredData, gSearch,searchTerm };
}
