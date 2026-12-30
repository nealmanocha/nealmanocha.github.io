import { Html, Head, Main, NextScript } from "next/document";
import { PIXEL, THEME } from "@/lib/theme";

export default function Document() {
  return (
    <Html
      lang="en"
      data-palette={THEME === "classic" ? undefined : THEME}
      data-pixel={PIXEL ? "true" : undefined}
    >
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
