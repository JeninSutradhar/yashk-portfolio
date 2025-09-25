import type { Metadata } from "next";
import Link from "next/link";
import { Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Premium-styled grotesk via Google Fonts
const Display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Yash Kulkarni — Portfolio",
  description: "Minimal brutalist portfolio. Cybersecurity, OSINT, and product engineering.",
  metadataBase: new URL("https://yashk.local"),
  openGraph: {
    title: "Yash Kulkarni — Portfolio",
    description: "Minimal brutalist portfolio. Cybersecurity, OSINT, and product engineering.",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${Display.variable} ${geistMono.variable} antialiased`}>
        <header className="container" style={{paddingTop: "20px", paddingBottom: "20px"}}>
          <div className="brut-border" style={{display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px"}}>
            <Link href="/" style={{textDecoration: "none", color: "inherit"}}>Yashk<span style={{color: "var(--color-muted)"}}>.app</span></Link>
            <nav style={{display: "flex", gap: "12px"}}>
              <a className="brut-button" href="#work">Work</a>
              <a className="brut-button" href="#about">About</a>
              <a className="brut-button" href="#contact">Contact</a>
            </nav>
          </div>
        </header>
        <div className="container">{children}</div>
        <footer className="container" style={{paddingTop: "24px", paddingBottom: "48px"}}>
          <div className="brut-border" style={{display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px"}}>
            <span style={{color: "var(--color-muted)", fontSize: "14px"}}>© {new Date().getFullYear()} Yash Kulkarni</span>
            <div style={{display: "flex", gap: "8px"}}>
              <a className="brut-button" href="https://github.com/0day-Yash" target="_blank" rel="noreferrer">GitHub</a>
              <a className="brut-button" href="https://x.com" target="_blank" rel="noreferrer">X</a>
              <a className="brut-button" href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
