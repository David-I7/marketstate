import { NextRequest, NextResponse } from "next/server";

export function GET(request: NextRequest) {
  const { method, ip, referrer, headers, credentials, cookies } = request;

  return new NextResponse("Hello");
}
