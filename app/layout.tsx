import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marcell",
  description: "Página pessoal de Marcell",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
