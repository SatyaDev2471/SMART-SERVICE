import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({ 
  subsets: ["latin"],
  variable: "--font-geist-sans"
})
const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: "--font-geist-mono"
})

export const metadata: Metadata = {
  title: 'Smart Service | ಸ್ಮಾರ್ಟ್ ಸರ್ವೀಸ್ - Solar, UPS, Chimney, RO, Geyser Services in Bengaluru & Davanagere',
  description: 'Smart Service provides professional Solar, UPS, Kitchen Chimney, RO Water Purifier, Gas & Electric Geyser, Gas Stove, and Electrical services in Bengaluru and Davanagere. ಬೆಂಗಳೂರು ಮತ್ತು ದಾವಣಗೆರೆಯಲ್ಲಿ ವೃತ್ತಿಪರ ಮನೆ ಸೇವೆಗಳು. Call 9739767666 for booking.',
  keywords: [
    'RO service Bengaluru',
    'UPS repair Bengaluru',
    'Solar installation Bengaluru',
    'Chimney service Bengaluru',
    'Geyser repair Bengaluru',
    'Water purifier service Bengaluru',
    'RO service Davanagere',
    'Solar panel installation',
    'Kitchen chimney cleaning',
    'Gas geyser service',
    'Electric geyser repair',
    'Gas stove repair',
    'Electrical services',
    'ಸೋಲಾರ್ ಸೇವೆ',
    'UPS ದುರಸ್ತಿ',
    'ಚಿಮ್ನಿ ಸ್ವಚ್ಛತೆ',
    'RO ಫಿಲ್ಟರ್ ಸೇವೆ',
    'ಗೀಸರ್ ದುರಸ್ತಿ',
    'Smart Service Bengaluru',
    'Smart Service Davanagere'
  ],
  authors: [{ name: 'Smart Service' }],
  creator: 'Smart Service',
  publisher: 'Smart Service',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    alternateLocale: 'kn_IN',
    url: 'https://smartservice.in',
    siteName: 'Smart Service',
    title: 'Smart Service | Professional Home Services in Bengaluru & Davanagere',
    description: 'Solar, UPS, Chimney, RO Water Purifier, Geyser, Gas Stove & Electrical Services. Trusted local service with experienced technicians. Call 9739767666.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Smart Service - Professional Home Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Smart Service | Home Services in Bengaluru & Davanagere',
    description: 'Solar, UPS, Chimney, RO, Geyser & Electrical Services. Call 9739767666.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1E40AF',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

// JSON-LD Structured Data for Local Business
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Smart Service',
  image: '/og-image.jpg',
  '@id': 'https://smartservice.in',
  url: 'https://smartservice.in',
  telephone: '+919739767666',
  email: 'ravi.balajishetty@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '#169/2, 1st Main, Taralabalu Badavane',
    addressLocality: 'Davanagere',
    postalCode: '577005',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 14.4647,
    longitude: 75.9209,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '08:00',
    closes: '20:00',
  },
  sameAs: [],
  priceRange: '$$',
  servesCuisine: '',
  areaServed: ['Bengaluru', 'Davanagere', 'Karnataka'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Home Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Solar Panel Installation & Service' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'UPS Sales & Repair' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Kitchen Chimney Service' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'RO Water Purifier Service' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Gas & Electric Geyser Service' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Gas Stove Service' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Electrical Services' } },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="kn" className="bg-background">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
