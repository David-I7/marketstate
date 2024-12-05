import { DEFAULT_TOTAL_RESULTS } from "@/data/api";
import { UAParser } from "ua-parser-js";
import { CRYPTO_CATEGORIES } from "@/data/api";

function validatePage(
  page: number,
  perPage: number,
  totalResults: number = DEFAULT_TOTAL_RESULTS
) {
  if (page * perPage >= totalResults + perPage) return -1;

  return 1;
}

function validatePageSoft(page: unknown) {
  if (typeof page !== "string") return -1;

  const PAGE = Number(page);

  if (isNaN(PAGE)) return -1;

  if (PAGE <= 0 || PAGE > 10) return -1;

  return PAGE;
}

function validatePerPage(perPage: unknown) {
  // Returning -1 => show default based on device type

  if (typeof perPage !== "string") return -1;

  const PER_PAGE = Number(perPage);

  if (isNaN(PER_PAGE)) return -1;

  if (
    PER_PAGE === (25 as number) ||
    PER_PAGE === 50 ||
    PER_PAGE === (100 as number)
  )
    return 1;

  return -1;
}

export function getDeviceType(UAHeader: string) {
  const ua = new UAParser(UAHeader);
  const device = ua.getDevice();

  const deviceType =
    device.type === "mobile"
      ? "mobile"
      : device.type === "tablet" || (device.type === undefined && device.vendor)
      ? "tablet"
      : "pc";

  return deviceType;
}

export function validateTLNavRequest(
  page: unknown,
  perPage: unknown,
  UAHeader: string
): {
  PER_PAGE: number;
  PAGE: number;
  deviceType: ReturnType<typeof getDeviceType>;
} {
  const deviceType = getDeviceType(UAHeader);

  let PER_PAGE =
    deviceType === "mobile" ? 25 : deviceType === "tablet" ? 50 : 100;
  PER_PAGE = validatePerPage(perPage) === 1 ? Number(perPage) : PER_PAGE;

  // page will always be max 1 for any category

  let PAGE = 1;
  PAGE = validatePageSoft(page) === -1 ? 1 : (Number(page) as number);

  PAGE = validatePage(PAGE, PER_PAGE) === 1 ? PAGE : 1;

  return { PAGE, PER_PAGE, deviceType };
}

export function validateHomeRequest(
  page: unknown,
  perPage: unknown,
  UAHeader: string,
  category: unknown
): {
  PAGE: number;
  PER_PAGE: number;
  deviceType: ReturnType<typeof getDeviceType>;
  CATEGORY: string;
} {
  const CATEGORY = validateCategory(category) === 1 ? (category as string) : "";

  const deviceType = getDeviceType(UAHeader);

  let PER_PAGE =
    deviceType === "mobile" ? 25 : deviceType === "tablet" ? 50 : 100;
  PER_PAGE = validatePerPage(perPage) === 1 ? Number(perPage) : PER_PAGE;

  // soft check, real check happens after I get total results
  let PAGE = validatePageSoft(page);
  PAGE = PAGE === -1 ? 1 : PAGE;

  return { PAGE, PER_PAGE, deviceType, CATEGORY };
}

export function validateCoinsRequest(
  page: number,
  perPage: number,
  totalResults: number
) {
  // page will always be 1 if invalid

  let PAGE = 1;

  PAGE = validatePage(page, perPage, totalResults) === 1 ? page : PAGE;

  return PAGE;
}
export function validateWatchlistRequest(
  page: unknown,
  perPage: unknown,
  deviceType: "mobile" | "tablet" | "pc",
  totalResults: number
) {
  // page will always be 1 if invalid
  let PER_PAGE =
    deviceType === "mobile" ? 25 : deviceType === "tablet" ? 50 : 100;
  PER_PAGE = validatePerPage(perPage) === 1 ? Number(perPage) : PER_PAGE;

  let PAGE = validatePageSoft(page);
  PAGE = PAGE === -1 ? 1 : PAGE;
  PAGE = validatePage(PAGE, PER_PAGE, totalResults) === 1 ? PAGE : 1;

  return { PAGE, PER_PAGE };
}

function validateCategory(category: unknown) {
  if (typeof category !== "string") return -1;

  if (
    !Object.values(CRYPTO_CATEGORIES).filter(
      (categoryDetails) => categoryDetails.id === category
    ).length
  )
    return -1;

  return 1;
}
