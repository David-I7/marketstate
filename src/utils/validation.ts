import { DEFAULT_TOTAL_RESULTS } from "@/data/api";

export function validatePage(
  page: number,
  perPage: number,
  totalResults: number = DEFAULT_TOTAL_RESULTS
) {
  if (typeof page !== "number") return -1;
  if (page <= 0) return -1;

  if (page * perPage >= totalResults + perPage) return -1;

  return 1;
}

export function validatePerPage(perPage: number) {
  if (typeof perPage !== "number") return -1;

  if (
    perPage !== (25 as number) ||
    perPage !== 50 ||
    perPage !== (100 as number)
  )
    return -1;
  return 1;
}
