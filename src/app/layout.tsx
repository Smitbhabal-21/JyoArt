import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";
import MouseTracker from "@/components/MouseTracker";

export const metadata: Metadata = {
  title: "JyoArt — Exquisite Indian Art",
  description:
    "Discover and collect stunning original paintings by Dr. Jyoti S. Bhabal. Elevating spaces with timeless artistry and elegance.",
  keywords: [
    "Indian art",
    "paintings",
    "contemporary art",
    "original art",
    "buy art online",
    "Dr. Jyoti Bhabal",
    "JyoArt",
  ],
  openGraph: {
    title: "JyoArt — Exquisite Indian Art",
    description:
      "Discover and collect stunning original paintings by Dr. Jyoti S. Bhabal.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <MouseTracker />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
