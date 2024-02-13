import './globals.css';
import { ThemeProvider } from '@/theme/theme-provider';
import Header from '@/ui/Header';
import { authCheck } from '@/utils/server/actions';


export const metadata = {
  title: 'JSONify',
  description: 'Export your Spotify data in JSON',
};

export default async function RootLayout({ children }) {
  const { isAuth } = await authCheck();
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col items-center bg-gradient-to-b dark:to-zinc-900 dark:from-transparent">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header isAuth={isAuth} />
          <main className="w-full flex-grow max-w-2xl px-3">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
