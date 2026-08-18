import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Authority Blueprint — X & LinkedIn Edition',
  description: 'Turn your best posts into a reusable AI voice skill that actually sounds like you.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg text-text">
        {children}
      </body>
    </html>
  );
}
