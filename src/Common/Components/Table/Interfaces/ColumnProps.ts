import React from "react";

export interface IColumn<T> {
  id: keyof T;
  label: string;
  render?: (value: unknown) => React.ReactNode;
  sortable?: boolean;
  width?: number | string;
  minWidth?: number | string;
}
