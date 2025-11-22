"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const BlogListPage = () => {
  const [blogs, setBlogs] = useState([]);

  const getBlogs = async () => {
    const res = await fetch("/api/blog/list");
    const data = await res.json();
    setBlogs(data);
  };

  useEffect(() => {
    getBlogs();
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-5">Blog List</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {blogs.map((blog: any) => (
          <div key={blog._id} className="p-4 border rounded-lg shadow">
            <Image
              src={blog.image}
              alt={blog.title}
              width={500}
              height={300}
              className="rounded-lg object-cover"
            />

            <h2 className="text-xl font-bold mt-3">{blog.title}</h2>
            <p className="text-gray-600">{blog.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogListPage;
