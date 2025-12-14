import type { ReactNode } from 'react';
import Image from 'next/image';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text)]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Image Section */}
          <div className="hidden lg:flex justify-center">
            <Image
              src="/BGlogo.png"
              alt="Discordia Auth"
              width={500}
              height={500}
              className="object-contain"
            />
          </div>
          {/* Form Section */}
          <div className="flex justify-center">
            <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-6 shadow-xl">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
