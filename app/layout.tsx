import type { Metadata } from "next";
import "./assets/global.css";

export const metadata: Metadata = {
  title: "LAM Project",
  description: "Next.js project with LangChain, Ollama, and Astra DB",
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
