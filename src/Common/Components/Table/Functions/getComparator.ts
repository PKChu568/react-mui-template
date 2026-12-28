import { type Order } from "../Interfaces";
import { descendingComparator } from "./descendingComparator";

export function getComparator<T extends Record<string, unknown>>(
  order: Order,
  orderBy: keyof T
): (a: T, b: T) => number {
  return order === "desc"
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}
