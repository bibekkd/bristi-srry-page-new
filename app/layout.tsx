import type { Metadata } from 'next';
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Sorry Bristi',
  description: 'An animated rainy blue sky apology hero page for Bristi from Bibek.',
  openGraph: {
    title: 'Sorry Bristi',
    description: 'An animated rainy blue sky apology hero page for Bristi from Bibek.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sorry Bristi',
    description: 'An animated rainy blue sky apology hero page for Bristi from Bibek.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-[#0B2A4A] text-white selection:bg-sky-300 selection:text-slate-950" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
