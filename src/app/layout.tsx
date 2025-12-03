import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI Test Automation Assistant',
  description: 'UI test kodlarınızı AI ile analiz edin, iyileştirin ve dönüştürün',
  keywords: ['test automation', 'selenium', 'playwright', 'cypress', 'AI', 'code analysis'],
  authors: [{ name: 'AI Test Automation Assistant' }],
  openGraph: {
    title: 'AI Test Automation Assistant',
    description: 'UI test kodlarınızı AI ile analiz edin, iyileştirin ve dönüştürün',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1e293b',
              color: '#f8fafc',
              borderRadius: '0.5rem',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#f8fafc',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#f8fafc',
              },
            },
          }}
        />
      </body>
    </html>
  );
}
