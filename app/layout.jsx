import './globals.css';

export const metadata = {
  title: 'Dakdekker — Vakwerk op elk dak',
  description: 'Van pannen tot zink — uw dak, gebouwd zoals het hoort.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
