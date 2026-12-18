import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Website metadata displayed in the browser tab
export const metadata: Metadata = {
  title: "Web_with_Kate | Web Development Portfolio",
  description: "Web design and development portfolio by Kate Redman.",
};

// Shared layout used across all pages
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>

        {/* Shared navigation bar */}
        <Navbar />

        {/* Displays the content of the current page */}
        <div className="page-content">
          {children}
        </div>

        {/* Shared website footer */}
        <Footer />

      </body>
    </html>
  );
}