export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto p-6 text-center">
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <p className="text-gray-700 mb-6">
        Have questions or suggestions? We’d love to hear from you!
      </p>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-gray-300 rounded-md p-2"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-gray-300 rounded-md p-2"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border border-gray-300 rounded-md p-2 h-32"
        />
        <button
          type="submit"
          className="bg-yellow-400 px-4 py-2 rounded-md text-gray-900 hover:bg-yellow-500"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
