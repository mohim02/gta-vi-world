import { NextRequest, NextResponse } from "next/server";

const supportedLocales = [
  "en", "bn", "es", "pt-BR", "fr", "de", "it", "ru",
  "ja", "ko", "zh-CN", "zh-TW", "pl", "ar", "hi", "tr",
];

const defaultLocale = "en";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segments = pathname.split("/");
  const firstSegment = segments[1];

  const locale = supportedLocales.find(
    (item) => item.toLowerCase() === firstSegment?.toLowerCase()
  );

  if (locale) {
    const url = request.nextUrl.clone();
    const pathWithoutLocale = pathname.slice(firstSegment.length + 1);

    url.pathname = pathWithoutLocale || "/";

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-gta-locale", locale);
    requestHeaders.set("x-gta-pathname", url.pathname);

    return NextResponse.rewrite(url, {
      request: {
        headers: requestHeaders,
      },
    });
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname}`;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|images|icons|fonts).*)",
  ],
};