import { NextRequest, NextResponse } from "next/server";
import { validateCoinsRequest } from "@/utils/validation";
import { getCoinList } from "@/lib/coinGecko";
import getOrSetCache from "@/services/redisDataAccess";
import { CACHE_KEYS } from "@/data/api";

type Props = {
  params: { params: Promise<{ id: string }> };
};

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const perPage = searchParams.get("per_page");
  const page = searchParams.get("page");
  const category = searchParams.get("category");

  try {
    const { PAGE, PER_PAGE, CATEGORY } = validateCoinsRequest(
      page,
      perPage,
      category
    );

    const res = await getOrSetCache(
      `${CACHE_KEYS.coinList}page=${PAGE}&per_page=${PER_PAGE}${CATEGORY}`,
      () => getCoinList(PAGE.toString(), PER_PAGE.toString(), CATEGORY)
    );

    if (res.error) throw res.error;

    return new NextResponse(JSON.stringify(res.data));
  } catch (err) {
    if (err instanceof Error) {
      return new NextResponse(
        JSON.stringify({
          error: {
            message: err.message,
          },
        }),
        { status: 400, statusText: "bad request" }
      );
    }
  }

  return new NextResponse(null, {
    status: 500,
    statusText: "internal server error",
  });
}
