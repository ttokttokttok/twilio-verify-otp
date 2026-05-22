import type { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'Twilio Verify Demo',
  description: 'Two-step phone verification with Twilio Verify',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
