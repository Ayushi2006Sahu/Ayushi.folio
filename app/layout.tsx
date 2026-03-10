import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './global.css'
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Ayushi.folio',
  description: 'Full Stack Developer & AI Engineer',
  icons: {
    icon: '/icon',
    shortcut: '/icon',
    apple: '/icon',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style>{`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          html {
            scroll-behavior: smooth;
          }

          body {
            background-color: rgb(2, 6, 23);
            background-image: 
              linear-gradient(180deg, rgba(6, 182, 212, 0.03) 0%, rgba(168, 85, 247, 0.02) 50%, rgba(2, 6, 23, 0) 100%),
              radial-gradient(ellipse 80% 80% at 50% 0%, rgba(6, 182, 212, 0.08) 0%, transparent 50%),
              radial-gradient(ellipse 80% 80% at 50% 100%, rgba(168, 85, 247, 0.05) 0%, transparent 50%);
            background-attachment: fixed;
            color: rgb(255, 255, 255);
            position: relative;
          }

          body::before {
            content: '';
            position: fixed;
            inset: 0;
            background: linear-gradient(180deg, transparent 0%, rgba(2, 6, 23, 0.4) 100%);
            pointer-events: none;
            z-index: 1;
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-fade-in {
            animation: fadeIn 0.8s ease-out;
          }

          .delay-700 {
            animation-delay: 0.7s;
          }
        `}</style>
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}