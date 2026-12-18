import Link from "next/link";

// Reusable navigation component for all website pages
export default function Navbar() {
  return (
    <header className="navbar">

      {/* Brand logo and link to the home page */}
      <Link href="/" className="logo">
        🕷️ Web_with_Kate
      </Link>

      {/* Navigation links using Next.js routing */}
      <nav aria-label="Main navigation" className="nav-links">
        <Link href="/">Home</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </nav>

    </header>
  );
}