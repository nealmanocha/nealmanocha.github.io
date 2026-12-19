import { type AppType } from "next/dist/shared/lib/utils";

import "@fontsource-variable/dm-sans";
import "@fontsource/silkscreen/400.css";
import "@fontsource/silkscreen/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@/styles/globals.css";
import "@/styles/locomotive-scroll.css";

const MyApp: AppType = ({ Component, pageProps }) => {
  return (
    <div lang={"en"} style={{ fontFamily: "'DM Sans Variable', sans-serif" }}>
      <Component {...pageProps} />
    </div>
  );
};

export default MyApp;
