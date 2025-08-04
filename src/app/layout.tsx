import 'antd/dist/reset.css';
import './globals.css';
import { ReduxProvider } from '@/state/provider';
import Head from 'next/head';
import { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>POS Dashboard</title>
        <meta name="description" content="Your POS System" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com"  />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body className="antialiased bg-white text-gray-900 scroll-smooth">
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
