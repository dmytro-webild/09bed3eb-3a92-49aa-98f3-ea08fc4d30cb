import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'AMG Barbershop | Premium Grooming in West Village NYC',
  description: 'Experience unparalleled precision and style at AMG Barbershop. Offering haircuts, beard trims, hot towel shaves, and more in the heart of Greenwich Ave with 795+ 5-star reviews.',
  keywords: ["barbershop, West Village, NYC, Greenwich Ave, haircuts, beard trims, fades, hot towel shaves, AMG Barbershop, grooming, men's salon, online booking"],
  openGraph: {
    "title": "AMG Barbershop | Premium Grooming in West Village NYC",
    "description": "Experience unparalleled precision and style at AMG Barbershop. Offering haircuts, beard trims, hot towel shaves, and more in the heart of Greenwich Ave with 795+ 5-star reviews.",
    "url": "/",
    "siteName": "AMG Barbershop",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/flat-lay-composition-shaving-objects_23-2148121960.jpg",
        "alt": "Luxurious barbershop interior"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "AMG Barbershop | Premium Grooming in West Village NYC",
    "description": "Experience unparalleled precision and style at AMG Barbershop. Offering haircuts, beard trims, hot towel shaves, and more in the heart of Greenwich Ave with 795+ 5-star reviews.",
    "images": [
      "http://img.b2bpic.net/free-photo/flat-lay-composition-shaving-objects_23-2148121960.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
