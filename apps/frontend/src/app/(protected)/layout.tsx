import { PropsWithChildren } from 'react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';

export default function ProtectedLayout({ children }: PropsWithChildren) {
  return (
    <main className="flex min-h-screen flex-col bg-black">
      <Header />
      <section className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </section>
      <Footer />
    </main>
  );
}


