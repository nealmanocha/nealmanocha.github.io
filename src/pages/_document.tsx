import { Html, Head, Main, NextScript } from "next/document";
import { CHRISTMAS } from "@/lib/theme";

export default function Document() {
  return (
    <Html lang="en" data-palette={CHRISTMAS ? "christmas" : undefined}>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
