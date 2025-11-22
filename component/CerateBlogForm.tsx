"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

export default function CreateBlogForm() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("title", e.target.title.value);
    formData.append("description", e.target.description.value);
    formData.append("image", e.target.image.files[0]);

    const res = await fetch("/api/blog", {
      method: "POST",
      body: formData,
    });

    const result = await res.json();
    setLoading(false);

    if (result.success) {
      toast.success("Blog Created!");
      e.target.reset();
    } else {
      toast.error("Failed to create blog");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto mt-32">
      <div>
        <Label>Title</Label>
        <Input name="title" placeholder="Blog title" required />
      </div>

      <div>
        <Label>Description</Label>
        <Textarea name="description" placeholder="Blog description..." required />
      </div>

      <div>
        <Label>Image</Label>
        <Input type="file" name="image" accept="image/*" required />
      </div>

      <Button type="submit" disabled={loading} className="w-full py-5">
        {loading ? "Uploading..." : "Create Blog"}
      </Button>
    </form>
  );
}
