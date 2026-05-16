import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gozzon - Backend API',
  description: 'API para gestionar productos de Gozzon',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}