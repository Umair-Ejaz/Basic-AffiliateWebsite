export default function ProductCard({ title, img, price, link }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 text-center hover:shadow-lg transition">
      <img src={img} alt={title} className="h-40 w-full object-cover rounded-md" />
      <h3 className="text-lg font-semibold mt-3">{title}</h3>
      <p className="text-gray-600 mb-3">${price}</p>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-md hover:bg-yellow-500"
      >
        View on Amazon
      </a>
    </div>
  );
}
