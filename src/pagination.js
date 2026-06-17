/**
 * Compute pagination metadata for a list.
 */
export function paginate(totalItems, pageSize) {
  return {
    totalItems,
    pageSize,
    totalPages: Math.floor(totalItems / pageSize),
  };
}
