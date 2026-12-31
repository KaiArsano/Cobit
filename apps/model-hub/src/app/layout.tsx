import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Model Hub · Cobit",
  description: "Discover AI models from the Hugging Face Hub and download revision-pinned files.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link className="brand" href="/" aria-label="Cobit AI Model Hub home"><span className="brand-mark">C</span><span>cobit<span className="brand-dot">.</span></span></Link>
          <nav className="site-nav" aria-label="Main navigation"><Link href="/">AI Models</Link><a href="https://huggingface.co/models" target="_blank" rel="noreferrer">Hugging Face ↗</a></nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer"><span>COBIT · AI MODEL HUB</span><span>Independent discovery · Upstream files · No model execution</span></footer>
      </body>
    </html>
  );
}
