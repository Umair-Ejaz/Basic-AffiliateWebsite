import ProductCard from "../components/ProductCard";

const products = [
  {
    title: "Bluetooth Speaker",
    img: "https://m.media-amazon.com/images/I/71VbHaA1bAL._AC_SL1500_.jpg",
    price: 45.99,
    link: "https://www.amazon.com/dp/B0B8SFT6XH",
  },
  {
    title: "Wireless Charger",
    img: "https://m.media-amazon.com/images/I/61R4+uLHoRL._AC_SL1500_.jpg",
    price: 19.99,
    link: "https://www.amazon.com/dp/B0C6L1L9TJ",
  },
  {
    title: "Laptop Stand",
    img: "https://m.media-amazon.com/images/I/61UQ55oG1PL._AC_SL1500_.jpg",
    price: 29.99,
    link: "https://www.amazon.com/dp/B07Z7YQ9K7",
  },
];

export default function Products() {
  return (
    <section className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center mb-8">🛍️ Our Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p, i) => (
          <ProductCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}
