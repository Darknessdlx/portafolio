import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Inter, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { AppChrome } from '@/components/layout/AppChrome';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { ThemedToaster } from '@/components/providers/ThemedToaster';
import { LocaleProvider } from '@/context/LocaleContext';
import { NavigationProvider } from '@/context/NavigationContext';
import { ThemeProvider } from '@/context/ThemeContext';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://bryanbenitez.dev'
  ),
  title: {
    default: 'Bryan Benitez — Full-Stack & AI Software Engineer',
    template: '%s | Bryan Benitez',
  },
  description:
    'Portafolio de ingeniería de Bryan Benitez (Darknessdlx). Full-Stack & AI Software Engineer — TypeScript, Next.js, React 19, Node.js, Rust/Tauri, Python & AWS. Top 30 Hackathon AWS + Código Facilito.',
  keywords: [
    'Bryan Benitez',
    'Darknessdlx',
    'Full-Stack Software Engineer',
    'AI Software Engineer',
    'TypeScript',
    'Next.js',
    'React',
    'Node.js',
    'AWS',
    'Amazon Bedrock',
    'Rust',
    'Tauri',
    'Software Developer Puebla Mexico',
  ],
  authors: [{ name: 'Bryan Benitez', url: 'https://github.com/Darknessdlx' }],
  creator: 'Bryan Benitez',
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    alternateLocale: ['en_US'],
    title: 'Bryan Benitez — Full-Stack & AI Software Engineer',
    description:
      'Sistemas Full-Stack, arquitectura SaaS, aplicaciones desktop Rust/Tauri e ingeniería de IA en AWS. Top 30 Hackathon AWS + Código Facilito.',
    siteName: 'Bryan Benitez Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bryan Benitez — Full-Stack & AI Software Engineer',
    description:
      'Full-Stack & AI Software Engineer — TypeScript, Next.js, React 19, Node.js, Rust/Tauri, Python & AWS.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = window.localStorage.getItem('bryan-portfolio-theme');
    var theme = stored === 'light' ? 'light' : 'dark';
    var root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    root.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      className={`dark ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-accent/30">
        <ThemeProvider>
          <LocaleProvider>
            <NavigationProvider>
              <SmoothScrollProvider>
                <AppChrome>{children}</AppChrome>
              </SmoothScrollProvider>
              <ThemedToaster />
            </NavigationProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
