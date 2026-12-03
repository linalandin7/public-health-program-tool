import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Public Health Program Lab",
  description:
    "From public health problems to evidence-informed interventions.",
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
