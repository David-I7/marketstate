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

export function validateHomeRequest(
  UAHeader: string,
  category: unknown
): {
  deviceType: ReturnType<typeof getDeviceType>;
  CATEGORY: string;
} {
  const CATEGORY = validateCategory(category) === 1 ? (category as string) : "";

  const deviceType = getDeviceType(UAHeader);

  return { deviceType, CATEGORY };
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
