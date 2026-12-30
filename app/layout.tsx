import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { VSCodeProvider } from '@/components/vscode-provider';
import { getResumeData } from '@/lib/resume';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'] });

const resumeData = getResumeData();

export const metadata: Metadata = {
  title: `${resumeData.personal.name} - ${resumeData.personal.title}`,
  description: resumeData.summary,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* GitHub Pages cannot set response headers, so security policy is delivered via meta tags.
            'unsafe-inline' scripts are required by Next.js static-export hydration and next-themes. */}
        <meta httpEquiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://avatars.githubusercontent.com; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests" />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body className={cn(inter.className, "antialiased")}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <VSCodeProvider>
            {children}
          </VSCodeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}