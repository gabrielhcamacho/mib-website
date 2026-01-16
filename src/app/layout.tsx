import "./globals.css";

// Root layout is minimal - actual layouts are in route groups
// (main) - regular site pages with header/footer
// (presentation) - fullscreen presentation pages without navigation
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
