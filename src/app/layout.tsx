import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wikak.eu - Przerwa techniczna",
  description: "Strona jest aktualnie w przerwie technicznej. Odwiedź wikak.eu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <body style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}
