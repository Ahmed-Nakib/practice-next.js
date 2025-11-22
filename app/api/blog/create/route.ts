import { NextResponse } from "next/server";
import Blog from "@/models/Blog";
import { writeFile } from "fs/promises";
import { connectDB } from "@/lib/db";

export async function POST(req: Request) {
  try {
    await connectDB();

    const formData = await req.formData();
    const file: File | null = formData.get("image") as unknown as File;

    // image save
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const imagePath = `public/uploads/${file.name}`;
    await writeFile(imagePath, buffer);

    const newBlog = await Blog.create({
      title: formData.get("title"),
      subtitle: formData.get("subtitle"),
      description: formData.get("description"),
      image: `/uploads/${file.name}`,
    });

    return NextResponse.json({ message: "Blog Created", blog: newBlog });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Something went wrong" });
  }
}
