 
import Link from 'next/link';
import React, { ReactNode } from 'react';

 export function Navbar () {
  return (
    <nav className="bg-white shadow-lg fixed w-full z-10 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-gray-900 transition duration-300 hover:text-indigo-600">
              ModernApp
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link 
                href="/create" 
                className="text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
              >
                Create
              </Link>
              <Link 
                href="/posts" 
                className="text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
              >
                Post
              </Link>
              <Link 
                href="/blog" 
                className="text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
              >
                Blog
              </Link>
            </div>
          </div>
          
          <div className="md:hidden">
            <button className="text-gray-500 hover:text-gray-700 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
              {/* Menu Icon Placeholder */}
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
          
        </div>
      </div>
    </nav>
  );
}

// Props interface তৈরি করা হলো RootLayout-এর জন্য
interface RootLayoutProps {
  children: ReactNode; 
}

// রুট লেআউট কম্পোনেন্ট
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="bn">
      <head>
        <title>Next.js Tailwind App</title>
      </head>
      <body className="pt-16 bg-gray-50"> {/* pt-16 যোগ করা হয়েছে Navbar-এর হাইট অনুযায়ী */}
        <Navbar /> 
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}