import type { Metadata, Viewport } from "next";
import { Chewy } from "next/font/google";
import StyledComponentsRegistry from "@/app/components/StyledComponentsRegistry";
import { ThemeProvider } from "@/app/components/ThemeProvider";

const chewy = Chewy({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-chewy",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dood — Mood Tracker",
  description: "A 365-day mood tracker with daily doodles.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F5F0" },
    { media: "(prefers-color-scheme: dark)", color: "#1E293B" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={chewy.variable}>
      <body>
        <StyledComponentsRegistry>
          <ThemeProvider>{children}</ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
