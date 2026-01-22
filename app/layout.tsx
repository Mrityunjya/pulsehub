import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'PulseHub AI',
  description: 'Real-Time Hospital Patient Flow & Operations Dashboard',
};

interface LayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en">
      <body className="bg-gray-100 font-sans">
        {/* Header */}
        <header className="w-full bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">PulseHub AI</h1>
          <nav className="space-x-4">
            <a href="#" className="text-gray-700 font-medium hover:text-indigo-600">Dashboard</a>
            <a href="#" className="text-gray-700 font-medium hover:text-indigo-600">Hospitals</a>
            <a href="#" className="text-gray-700 font-medium hover:text-indigo-600">Settings</a>
          </nav>
        </header>

        {/* Main Content */}
        <main className="min-h-screen p-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="w-full bg-white shadow-inner p-4 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} PulseHub AI. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
