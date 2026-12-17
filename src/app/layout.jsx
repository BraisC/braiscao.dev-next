import { Montserrat } from 'next/font/google';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';

import StyledComponentsRegistry from '@/lib/StyledComponentsRegistry';
import Layout from '@/components/Layout';

// Font Awesome CSS is imported above, so don't inject it at runtime.
config.autoAddCss = false;

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-montserrat',
});

const description = 'Hi, I am Brais!';
const shareTitle = 'Brais Cao - Front-end Developer';

export const metadata = {
  metadataBase: new URL('https://braiscao.dev'),
  title: 'Brais Cao - Frontend Engineer',
  description,
  openGraph: {
    title: shareTitle,
    description,
    type: 'website',
    images: '/sharing.png',
  },
  twitter: {
    card: 'summary',
    creator: '@braisc',
    title: shareTitle,
    description,
    images: '/sharing.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <StyledComponentsRegistry>
          <Layout>{children}</Layout>
        </StyledComponentsRegistry>
        {/* Portal target for the portfolio modal (was added in gatsby-ssr.js) */}
        <div id="modal" />
      </body>
    </html>
  );
}
