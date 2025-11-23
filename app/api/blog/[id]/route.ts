import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Blog from "@/models/Blog";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET,
});

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const { id } = params;

    const blog = await Blog.findById(id);
    if (!blog) return NextResponse.json({ success: false, error: "Blog not found" }, { status: 404 });

    // Delete image from Cloudinary
    const publicId = blog.image.split("/").pop()?.split(".")[0];
    if (publicId) await cloudinary.uploader.destroy(`blogs/${publicId}`);

    await Blog.findByIdAndDelete(id);

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
