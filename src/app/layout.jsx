import { Montserrat } from 'next/font/google';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';

import StyledComponentsRegistry from '@/lib/StyledComponentsRegistry';
import {
  COLOR_BACKGROUND,
  SHARE_TITLE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from '@/lib/site';
import Layout from '@/components/Layout';

// Font Awesome CSS is imported above, so don't inject it at runtime.
config.autoAddCss = false;

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-montserrat',
});

const shareImage = {
  url: '/sharing.png',
  width: 1356,
  height: 697,
  alt: SITE_TITLE,
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SHARE_TITLE,
    description: SITE_DESCRIPTION,
    url: '/',
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [shareImage],
  },
  twitter: {
    card: 'summary',
    creator: '@braisc',
    title: SHARE_TITLE,
    description: SITE_DESCRIPTION,
    images: [shareImage],
  },
};

export const viewport = {
  themeColor: COLOR_BACKGROUND,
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
