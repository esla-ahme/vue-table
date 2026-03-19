export interface IColumn {
    title: string; // Display name of the column
    key: string; // Unique identifier for the column, used for data mapping
    type: 'string' | 'number' | 'boolean' | 'date';
    nullable?: boolean;
    width?: number; // optional fixed width in px, overrides type default
}
