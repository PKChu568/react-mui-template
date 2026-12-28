import type { SelectedFilter } from "../../SelectedFilter";
import type { IFilterAttribute } from "../Interfaces";

export const getSelectedFiltersArray = (
  checked: Record<number, number[]>,
  filters: IFilterAttribute[]
): SelectedFilter[] => {
  const result: SelectedFilter[] = [];
  Object.entries(checked).forEach(([typeIdStr, filterIds]) => {
    const typeId = parseInt(typeIdStr);
    const filterType = filters.find((f) => f.attributeId === typeId);
    if (filterType) {
      filterIds.forEach((filterId) => {
        const filter = filterType.attributeValues.find(
          (f) => f.id === filterId
        );
        if (filter) {
          result.push({
            id: filter.id ?? 0,
            name: filter.label,
            typeId: typeId,
            typeName: filterType.attributeType,
            isChecked: filter.isChecked ?? false,
          });
        }
      });
    }
  });
  return result;
};