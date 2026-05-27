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
    'Discover The Enchanted Labyrinth: a local tabletop and fantasy game shop with curated products and a welcoming in-store experience.',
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
