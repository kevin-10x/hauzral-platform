import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hauzral Cloud — Platform Engineering Console",
  description:
    "Ship an application through containerization, orchestration, observability, AI operations, tenancy and global rollout — one pipeline, six stages.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <div className="min-h-screen bg-base-950 bg-grid bg-[size:32px_32px]">
          {children}
        </div>
      </body>
    </html>
  );
}
