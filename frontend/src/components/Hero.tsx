export default function Hero() {
  return (
    <section className="pt-24 px-10 grid md:grid-cols-2 gap-10 items-center">
      
      <div>
        <p className="text-gray-500 text-sm">
          Effective updates for the modern world
        </p>

        <h1 className="text-5xl font-bold mt-3">
          Ovalen will make your life easier
        </h1>

        <button className="mt-6 px-6 py-3 bg-black text-white rounded-full">
          Explore Product
        </button>
      </div>

      <img
        src="/watch.png"
        className="rounded-xl shadow-lg"
      />
    </section>
  );
}