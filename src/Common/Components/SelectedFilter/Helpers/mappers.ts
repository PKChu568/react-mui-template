import type { IFilterAttribute } from "../../SearchFilter";
import type { SelectedFilter } from "../SelectedFilter";

export function mapFiltersToSelectedFilters(
    filters: Record<number, number[]>,
    filterConfig: IFilterAttribute[] | undefined
): SelectedFilter[] {
    return Object.entries(filters).flatMap(([typeId, ids]) => {
        const filterType = filterConfig?.find(f => f.attributeId === Number(typeId));
        return ids.map(id => {
            const filterItem = filterType?.attributeValues?.find(item => item.id === id);
            return {
                id,
                name: filterItem?.label || "",
                typeId: Number(typeId),
                typeName: filterType?.attributeType || "",
                isChecked: true
            };
        });
    });
}