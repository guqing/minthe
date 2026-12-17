import type { Metadata } from "next"
import "./globals.css"
import { ThemeScript } from "@/components/theme-script"

export const metadata: Metadata = {
  title: "Minthe parity",
  description:
    "Mintlify dashboard parity surfaces built on @minthe/ui and the Mentha semantic tokens.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-svh bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  )
}
