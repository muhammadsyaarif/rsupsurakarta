import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Simple Web",
  description: "3 images and 3 buttons",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-zinc-50 dark:bg-black text-black dark:text-white">
        {children}
      </body>
    </html>
  );
}