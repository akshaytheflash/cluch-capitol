import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cluch Capitol — Don’t buy it blind",
  description:
    "Delhi used-car buyers see only verified mechanics matched to the exact car they want. The mechanic inspects, test-drives, and returns a scored verdict before you pay.",
};

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{props.children}</body>
    </html>
  );
}
