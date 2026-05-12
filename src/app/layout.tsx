import "@/styles/globals.css";
import "@mantine/core/styles.css";

import { type Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import { ColorSchemeScript, MantineProvider, mantineHtmlProps } from "@mantine/core";

export const metadata: Metadata = {
  title: "Nouse",
  description: "Your student newspaper",
  icons: [{ rel: "icon", url: "/favicon.png" }],
};

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={playfair.variable} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
      </head>
      <body style={{ display: "flex", minHeight: "100vh", flexDirection: "column" }}>
        <MantineProvider theme={{ fontFamily: "'Playfair Display', serif" }}>{children}</MantineProvider>
      </body>
    </html>
  );
}
