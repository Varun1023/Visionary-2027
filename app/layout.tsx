import type { Metadata } from 'next';
import '@fontsource/bricolage-grotesque/400.css';
import '@fontsource/bricolage-grotesque/600.css';
import '@fontsource/bricolage-grotesque/800.css';
import '@fontsource/anton';
import '@fontsource/shrikhand';
import '@fontsource/caveat/700.css';
import './globals.css';
export const metadata: Metadata={title:'Visionary 2027 — Design your year before it happens.',description:'Make your own personalized, printable 2027 vision board. No signup.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
