import type { IColumn } from "./column";

export interface TableProps{
    columnsConfig: IColumn[];
    data: Record<string, any>[];
    isLoading?: boolean;
}