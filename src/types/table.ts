import type { IColumn } from "./column";

export interface TableProps{
    columnsConfig: IColumn[];
    data: Record<string, any>[];
    isLoading?: boolean;
}
export interface TableStatus{
      page: number,
    pageSize: number,
    sortKey: string,
    sortDirection: 'asc' | 'desc' ,
    hiddenColumns: string[],
    globalSearch: string,
    columnSearch: Record<string, string>,// columnKey: searchValue (removes global search when used)
}