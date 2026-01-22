import localFont from "next/font/local";

export const Satoshi = localFont({
  src: [
    {
      path: "../../public/fonts/BespokeSerif-Variable.woff2",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
});
