import type { Metadata } from "next";
import "./globals.css";

import "@mantine/carousel/styles.css";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";

import {
  ColorSchemeScript,
  MantineProvider,
  mantineHtmlProps,
} from "@mantine/core";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "KasagiList",
  description: "Your anime list",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
      </head>
      <body className={`antialiased`}>
        <MantineProvider defaultColorScheme="dark">
          <Providers>{children}</Providers>
        </MantineProvider>
      </body>
    </html>
  );
}
