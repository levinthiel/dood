import type { Metadata, Viewport } from "next";
import { Chewy } from "next/font/google";
import { LocaleProvider } from "@/app/components/LocaleProvider";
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
  icons: {
    icon: "/dood-favicon.svg",
    apple: "/dood-favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#E0DEE2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={chewy.variable} suppressHydrationWarning>
      <body>
        <StyledComponentsRegistry>
          <LocaleProvider>
            <ThemeProvider>{children}</ThemeProvider>
          </LocaleProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
