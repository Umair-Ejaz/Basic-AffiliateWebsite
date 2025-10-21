const blogPosts = [
  {
    title: "Best Tech Gadgets for Students in 2025",
    date: "Oct 18, 2025",
    summary: "A quick look at affordable and useful gadgets for students.",
  },
  {
    title: "How to Choose the Right Smartwatch",
    date: "Oct 12, 2025",
    summary: "Compare fitness, battery life, and price before buying.",
  },
];

export default function Blog() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-8 text-center">📰 Latest Blog Posts</h2>
      <div className="space-y-6">
        {blogPosts.map((post, index) => (
          <div key={index} className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg">
            <h3 className="text-xl font-semibold">{post.title}</h3>
            <p className="text-gray-500 text-sm">{post.date}</p>
            <p className="mt-2 text-gray-700">{post.summary}</p>
            <button className="mt-3 bg-yellow-400 px-4 py-2 rounded-md text-gray-900 hover:bg-yellow-500">
              Read More
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
