import type { Metadata, Viewport } from 'next';
import { APP_NAME } from '@monolith/config';
import { SiteShell } from '@/components/site-shell';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: `${APP_NAME} | The Enchanted Labyrinth`,
  description:
    'Discover The Enchanted Labyrinth on St Alkmond\'s Place, Shrewsbury — crystals, incense, jewellery, gifts and a welcoming mystical shop experience.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
