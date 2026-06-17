/**
 * Compute pagination metadata for a list.
 */
export function paginate(totalItems, pageSize) {
  return {
    totalItems,
    pageSize,
    totalPages: Math.ceil(totalItems / pageSize),
  };
}
