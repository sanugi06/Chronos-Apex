export default function Shop() {
  return (
    <section className="p-10">
      <h2 className="text-2xl mb-6">Explore the Ovalen Shop</h2>

      <div className="grid md:grid-cols-4 gap-6">
        {[1,2,3,4].map((i) => (
          <div className="border p-4 rounded-xl hover:shadow-lg">
            <div className="h-40 bg-gray-200 mb-4"></div>
            <h3>Watch {i}</h3>
            <p>$500</p>
          </div>
        ))}
      </div>
    </section>
  );
}