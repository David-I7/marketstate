import { DEFAULT_TOTAL_RESULTS } from "@/data/api";
import { UAParser } from "ua-parser-js";

function validatePage(
  page: string,
  perPage: number,
  totalResults: number = DEFAULT_TOTAL_RESULTS
) {
  if (typeof page !== "string") return -1;

  const PAGE = Number(page);

  if (isNaN(PAGE)) return -1;

  if (PAGE <= 0) return -1;

  if (PAGE * perPage >= totalResults + perPage) return -1;

  return 1;
}

function validatePerPage(perPage: string) {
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

function getDeviceType(UAHeader: string) {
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
  page: string,
  perPage: string,
  UAHeader: string
): {
  PAGE: number;
  PER_PAGE: number;
  deviceType: ReturnType<typeof getDeviceType>;
} {
  const deviceType = getDeviceType(UAHeader);

  let PER_PAGE =
    deviceType === "mobile" ? 25 : deviceType === "tablet" ? 50 : 100;
  PER_PAGE = validatePerPage(perPage) === 1 ? Number(perPage) : PER_PAGE;

  let PAGE = 1;
  PAGE = validatePage(page, PER_PAGE) === 1 ? Number(page) : PAGE;

  return { PAGE, PER_PAGE, deviceType };
}

export function validatePageAndPerPage(
  page: string,
  perPage: string,
  deviceType: 640 | 768 | 1024
) {
  let PER_PAGE = deviceType === 640 ? 25 : deviceType === 768 ? 50 : 100;
  PER_PAGE = validatePerPage(perPage) === 1 ? Number(perPage) : PER_PAGE;

  // console.log(validatePerPage(perPage), perPage);

  let PAGE = 1;
  PAGE = validatePage(page, PER_PAGE) === 1 ? Number(page) : PAGE;

  return { PAGE, PER_PAGE };
}
