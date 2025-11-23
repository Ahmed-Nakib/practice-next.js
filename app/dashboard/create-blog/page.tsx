"use client";

import { useState } from "react";

export default function CreateBlogForm() {
  const [image, setImage] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) return alert("Select image");

    setLoading(true);
    const formData = new FormData();
    formData.append("image", image);
    formData.append("title", title);
    formData.append("description", description);

    try {
      const res = await fetch("/api/blog", { method: "POST", body: formData });
      const data = await res.json();
      setLoading(false);

      if (data.success) {
        alert("Blog created!");
        setTitle(""); setDescription(""); setImage(null);
      } else alert(data.error);
    } catch (err) {
      console.error(err);
      setLoading(false);
      alert("Upload error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-20 space-y-4">
      <input type="file" accept="image/*" onChange={(e) => e.target.files && setImage(e.target.files[0])} required className="border p-2 w-full"/>
      <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} className="border p-2 w-full" required/>
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="border p-2 w-full" required/>
      <button type="submit" disabled={loading} className="bg-blue-600 text-white py-2 w-full rounded">{loading ? "Uploading..." : "Create Blog"}</button>
    </form>
  );
}
