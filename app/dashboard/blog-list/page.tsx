"use client";

import { useEffect, useState } from "react";

interface Blog { _id: string; title: string; description: string; image: string; }

export default function BlogListPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchBlogs = async () => {
    setLoading(true);
    const res = await fetch("/api/blog");
    const data = await res.json();
    setBlogs(data.blogs || []);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this blog?")) return;
    const res = await fetch(`/api/blog/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (data.success) fetchBlogs();
    else alert(data.error);
  };

  useEffect(() => { fetchBlogs(); }, []);

  return (
    <div className="max-w-3xl mx-auto mt-10 space-y-4">
      <h1 className="text-2xl font-bold mb-4">All Blogs</h1>
      {loading ? <p>Loading...</p> : blogs.length === 0 ? <p>No blogs</p> :
        blogs.map(blog => (
          <div key={blog._id} className="border p-4 rounded flex items-start gap-4">
            <img src={blog.image} alt={blog.title} className="w-24 h-24 object-cover rounded"/>
            <div className="flex-1">
              <h2 className="font-bold">{blog.title}</h2>
              <p className="text-sm text-gray-600">{blog.description}</p>
            </div>
            <button onClick={() => handleDelete(blog._id)} className="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
          </div>
        ))
      }
    </div>
  );
}
