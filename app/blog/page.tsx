import BlogList from "@/component/BlogList";

export default function BlogsPage() {
  return (
    <div className="max-w-5xl mx-auto mt-32">
      <h1 className="text-2xl font-bold mb-5 text-center">All Blogs</h1>
      <BlogList />
    </div>
  );
}
