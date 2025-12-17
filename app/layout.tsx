import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu">
      <body className="bg-[#0b1220] text-white">
        {children}
      </body>
    </html>
  );
}
