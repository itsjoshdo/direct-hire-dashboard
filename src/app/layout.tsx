import type { Metadata } from 'next'
import '../tokens.css'
import '../style.css'

export const metadata: Metadata = {
  title: 'JobNova — AI That Finds Jobs and Applies For You',
  description: 'The new way talent meets opportunity in the AI era. Navigate your career rise with effortless intelligence.',
  // The square mark, not jobnova_logo.png — that one is a 2439x512 wordmark and
  // would be an unreadable smear at 16px.
  icons: {
    icon: '/img/nav/logo_icon.png',
    apple: '/img/nav/logo_icon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@400;500;600;700&family=Lexend:wght@400;500&display=swap" rel="stylesheet" />
        {/*
          Hero mockup is the LCP element. Without this it isn't requested until
          the CSS has loaded and the hero-right cell is laid out, so it lands
          visibly after the rest of the hero. srcset/sizes/media are copied from
          the <picture> in components/Hero.tsx — keep the two identical, or the
          preload misses and the image is fetched twice.
        */}
        <link
          rel="preload"
          as="image"
          type="image/webp"
          media="(min-width: 860px)"
          imageSrcSet="/img/hero/mockup-7-1600.webp 1600w, /img/hero/mockup-7-2400.webp 2400w"
          imageSizes="(min-width: 1400px) 50vw, 760px"
          fetchPriority="high"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
