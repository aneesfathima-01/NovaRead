import type { Metadata } from "next";
import "./globals.css";
import { ReaderSettingsProvider } from "@/components/ReaderSettingsProvider";

export const metadata: Metadata = {
  title: "NovaRead",
  description: "AI-enhanced accessible reading workspace for every document."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ReaderSettingsProvider>{children}</ReaderSettingsProvider>
      </body>
    </html>
  );
}
