export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">
        Welcome to Page Router Assignment
      </h1>

      <a
        href="/posts"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        View Posts
      </a>
    </div>
  );
}
