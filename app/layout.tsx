import type { Metadata } from 'next';
import './style.css';
export const metadata: Metadata = { title: 'Das Große Wichteln 2026', description: 'Die geheime Familien-Wichtelaktion 2026' };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="de"><body>{children}</body></html>;
}
