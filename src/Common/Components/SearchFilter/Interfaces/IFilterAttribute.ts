export interface IFilterAttributeValue {
    id?: number | null;
    label: string;
    isChecked?: boolean;
}
export interface IFilterAttribute {
    attributeId: number;
    attributeType: string;
    attributeValues: Array<IFilterAttributeValue>;
}