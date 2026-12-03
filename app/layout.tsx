import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "The PIE Playbook",
  description:
    "An interactive health promotion playbook for planning, implementation, and evaluation.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
