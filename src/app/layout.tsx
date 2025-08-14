import { Analytics } from "@vercel/analytics/react"
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

// Load Inter font for non-Apple devices
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Sangmeshwar Kanaje Portfolio",
  description: "Interactive AI-powered portfolio of Sangmeshwar Kanaje - Data Scientist and Engineer specializing in Machine Learning, Data Analytics, and AI solutions",
  keywords: [
    "Sangmeshwar Kanaje", 
    "Data Scientist", 
    "Data Engineer", 
    "Machine Learning", 
    "AI", 
    "Python",
    "Data Analytics",
    "AWS",
    "Portfolio", 
    "Interactive", 
    "Sydney",
    "Australia"
  ],
  authors: [
    {
      name: "Sangmeshwar Kanaje",
      url: "https://github.com/Sangu80",
    },
  ],
  creator: "Sangmeshwar Kanaje",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sangmeshwar-portfolio.vercel.app",
    title: "Sangmeshwar Kanaje Portfolio",
    description: "Interactive AI-powered portfolio of Sangmeshwar Kanaje - Data Scientist and Engineer specializing in Machine Learning, Data Analytics, and AI solutions",
    siteName: "Sangmeshwar Kanaje Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sangmeshwar Kanaje Portfolio",
    description: "Interactive AI-powered portfolio of Sangmeshwar Kanaje - Data Scientist and Engineer specializing in Machine Learning, Data Analytics, and AI solutions",
    creator: "@sangmeshwar",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "",
    yandex: "",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <link rel="icon" href="/favicon.svg" sizes="any" />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          inter.variable,
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <main className="flex min-h-screen flex-col">
            {children}
          </main>
          <Toaster />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
