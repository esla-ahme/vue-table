import type { IColumn } from "./column";

export interface TableProps{
    columnsConfig: IColumn[];
    data: Record<string, any>[];
    isLoading?: boolean;
    draggableColumns?: boolean;
}
export interface TableStatus{
    page: number,
    pageSize: number,
    hiddenColumns: string[],
    columnSearch: Record<string, string>, // columnKey: searchValue (removes global search when used)
}