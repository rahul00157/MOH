import './globals.css';

export const metadata = {
  title: 'MOH Pulse',
  description: 'Your marketing clarity starts here.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
