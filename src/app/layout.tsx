import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "IVORA — Custom Business Automation Systems",
  description:
    "IVORA designs, builds, and delivers working automation systems — lead routing, follow-ups, billing ops, support triage, and integrations — sold and handed over on platform.",
  keywords: [
    "business automation",
    "workflow automation",
    "CRM automation",
    "process automation",
    "IVORA",
    "productized automation",
  ],
  openGraph: {
    title: "IVORA — Automations that run your operations",
    description:
      "Buy packaged or custom automations. We build them in your tools and hand them over ready for daily use.",
    type: "website",
  },
  icons: {
    icon: "/logo.jpg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
