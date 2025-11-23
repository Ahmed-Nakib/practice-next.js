import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";
import { v2 as cloudinary } from "cloudinary";

// Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// POST → create blog
export async function POST(req: Request) {
  try {
    await connectDB();

    const formData = await req.formData();
    const file: File | null = formData.get("image") as File;
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;

    if (!file) return NextResponse.json({ success: false, error: "No file" }, { status: 400 });
    if (!title || !description) return NextResponse.json({ success: false, error: "Title/description required" }, { status: 400 });

    const buffer = Buffer.from(await file.arrayBuffer());

    const uploadRes: any = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream({ folder: "blogs" }, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }).end(buffer);
    });

    const newBlog = await Blog.create({
      title,
      description,
      image: uploadRes.secure_url,
    });

    return NextResponse.json({ success: true, blog: newBlog });
  } catch (err: any) {
    console.error("POST /api/blog error:", err.message);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// GET → list blogs
export async function GET() {
  try {
    await connectDB();
    const blogs = await Blog.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, blogs });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
