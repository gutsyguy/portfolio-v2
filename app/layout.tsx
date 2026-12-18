import type { Metadata } from "next";
import localFont from "next/font/local";
import Shell from "@/components/Shell/Shell";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

const figtree = localFont({
  src: "./fonts/Figtree.woff2",
  variable: "--font-figtree",
  weight: "300 900",
});
const archivo = localFont({
  src: "./fonts/Archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});
const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
});

export const metadata: Metadata = {
  title: "Yalamber Subba",
  description:
    "Yalamber Subba is a software engineer and computer engineering student at UC Davis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${figtree.variable} ${archivo.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning>
        <ThemeProvider>
          <Shell>{children}</Shell>
        </ThemeProvider>
      </body>
    </html>
  );
}
