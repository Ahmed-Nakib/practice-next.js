

import React from 'react';
import getAllPosts from "@/lib/getAllPosts";
import Link from 'next/link';
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

async function Posts() {

  const posts: Post[] = await getAllPosts(); 
  

  return ( 
    <div className="container mx-auto px-4 py-8 mt-16 md:mt-20"> {/* mt-16 Navbar-এর জন্য */}
      <h1 className="text-4xl font-extrabold text-center text-white mb-12 animate-fade-in">
        আমাদের সর্বশেষ ব্লগ পোস্টগুলি
      </h1>

      {/* Grid Layout for Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post: Post) => (
          // Individual Post Card
          <div 
            key={post.id} 
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 
                       border border-gray-100 flex flex-col justify-between"
          >
            <div className="p-6">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-3 leading-tight">
                {post.title.charAt(0).toUpperCase() + post.title.slice(1)} {/* Capitalize first letter */}
              </h2>
              <p className="text-gray-600 text-base line-clamp-4"> {/* line-clamp-4: 4 লাইনের পর ellipsis */}
                {post.body.charAt(0).toUpperCase() + post.body.slice(1)} {/* Capitalize first letter */}
              </p>
            </div>
            <div className="p-6 border-t border-gray-50 bg-gray-50 text-right">
              <button 
                className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium 
                           rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 
                           focus:ring-offset-2 transition duration-200"
              >
                <Link href={`/posts/${post.id}`}>বিস্তারিত পড়ুন</Link>
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Posts;