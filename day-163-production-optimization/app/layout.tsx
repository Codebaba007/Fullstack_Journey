import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "./components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DevSpace | Developer Blog",
    template: "%s | DevSpace",
  },
  description:
    "Explore developer articles, programming tutorials, and technical insights.",
  applicationName: "DevSpace",
  keywords: [
    "Next.js",
    "React",
    "TypeScript",
    "Web Development",
    "Programming",
  ],
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}