import { Metadata } from 'next';
import { Space_Grotesk, Poppins } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['300', '400', '500', '600', '700'],
});

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Nobrecon | Contabilidade Estratégica',
  description: 'Cresça com clareza e segurança. Ajudamos empreendedores visionários a organizar finanças.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${spaceGrotesk.variable} ${poppins.variable}`}>
      <body className="bg-[#F9F9F9] text-[#0C0C0C] font-body antialiased selection:bg-[#FFA300]/30" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
