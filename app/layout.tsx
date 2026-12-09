import "./globals.css";
import Menu from "../components/Menu";
import StarBackground from "../components/StarBackground";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mridul Chopra · Portfolio",
  description:
    "Mridul Chopra, Computer Science student at Adelaide University. Projects, experience and contact details.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative min-h-screen bg-black text-white overflow-x-hidden">
        {/* Background */}
        <StarBackground />

        {/* Foreground */}
        <div className="relative z-10">
          <Menu />
          {children}
        </div>
      </body>
    </html>
  );
}
