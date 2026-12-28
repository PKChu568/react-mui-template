import { useState } from "react";

/**
 * Shared hook for filter panel state management.
 * Handles selected filter type, checked state, and search term.
 */
export function useFilterPanelState() {
  const [selectedFilterType, setSelectedFilterType] = useState<number>(0);
  const [checked, setChecked] = useState<Record<number, number[]>>({});
  const [searchTerm, setSearchTerm] = useState<string>("");

  const handleToggle = (value: number) => () => setSelectedFilterType(value);

  const handleChecked = (filterId: number, filterTypeId: number) => {
    setChecked((prev) => {
      const currentChecked = prev[filterTypeId] || [];
      const isChecked = currentChecked.includes(filterId);
      return {
        ...prev,
        [filterTypeId]: isChecked
          ? currentChecked.filter((id) => id !== filterId)
          : [...currentChecked, filterId],
      };
    });
  };

  const handleSearchChange = (value: string) => setSearchTerm(value);
  const handleClearSearch = () => setSearchTerm("");

  return {
    selectedFilterType,
    setSelectedFilterType,
    checked,
    setChecked,
    searchTerm,
    setSearchTerm,
    handleToggle,
    handleChecked,
    handleSearchChange,
    handleClearSearch,
  };
}
