import './globals.css';
import Pwa from '@/components/Pwa';

export const metadata = {
  title: 'RideShare',
  description: 'RideShare demo app for Java 3',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sq">
      <body><Pwa />{children}</body>
    </html>
  );
}
