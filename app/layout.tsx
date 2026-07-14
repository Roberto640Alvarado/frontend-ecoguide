import type { Metadata } from 'next';
import { Open_Sans } from 'next/font/google';
import './globals.css';
import { ClientLayout } from './ClientLayout';
import Footer from '@/components/layout/Footer';

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'EcoGuide Training - Practice English & Tourism',
  description: 'Learn English through interactive tour guide scenarios in El Salvador',
  icons: {
    icon: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={openSans.variable}>
      <body className="bg-cream text-navy-800 font-sans">
        <ClientLayout>{children}</ClientLayout>
        <Footer />
      </body>
    </html>
  );
}