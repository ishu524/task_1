import Head from 'next/head';
import { CommentSection } from '@/components/CommentSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black font-sans text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Head>
        <title>SafeComment | Inclusive Discussion Platform</title>
        <meta name="description" content="A safe and inclusive space for global conversations." />
      </Head>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <header className="mb-12 text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
            SafeComment
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience a truly inclusive community. Connect with people from around the world in your language, safely and respectfully.
          </p>
        </header>

        {/* Comments Section */}
        <section className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200 dark:border-zinc-800 p-6 md:p-8">
          <CommentSection />
        </section>

        <footer className="mt-16 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} SafeComment Platform. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
