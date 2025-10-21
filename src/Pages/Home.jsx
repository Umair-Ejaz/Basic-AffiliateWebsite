import ProductCard from "../components/ProductCard";

const sampleProducts = [
  {
    title: "Wireless Headphones",
    img: "https://via.placeholder.com/200",
    price: 39.99,
    link: "https://www.amazon.com/dp/example1",
  },
  {
    title: "Smartwatch 2025",
    img: "https://via.placeholder.com/200",
    price: 59.99,
    link: "https://www.amazon.com/dp/example2",
  },
  {
    title: "Gaming Mouse",
    img: "https://via.placeholder.com/200",
    price: 24.99,
    link: "https://www.amazon.com/dp/example3",
  },
];

export default function Home() {
  return (
    <section className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        🔥 Best Amazon Gadgets 2025
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {sampleProducts.map((p, i) => (
          <ProductCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}
