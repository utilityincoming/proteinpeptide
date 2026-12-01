import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const pair = url.pathname.slice("/compare/".length).split("-vs-");
  if (pair.length === 2 && pair[1] && pair[0] > pair[1]) {
    url.pathname = `/compare/${pair[1]}-vs-${pair[0]}`;
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = { matcher: "/compare/:pair" };
