import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Minthe — Mentha design system",
  description:
    "Mintlify Mentha 设计系统的 shadcn 组件库，行为层是 Base UI，样式是 Tailwind CSS v4。",
}

const themeScript = `try{var t=window.localStorage.getItem("minthe-theme");if(t==="dark"){document.documentElement.classList.add("dark")}}catch(e){}`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-svh bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  )
}
