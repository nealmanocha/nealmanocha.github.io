import { type AppType } from "next/dist/shared/lib/utils";

import "@fontsource-variable/dm-sans";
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
