export default function Navbar() {
  return (
    <div className="fixed top-0 w-full backdrop-blur-md bg-white/30 z-50">
      <div className="max-w-6xl mx-auto flex justify-between p-4">
        <h1 className="font-bold">OVALEN</h1>
        <div className="flex gap-6">
          <a href="#">Watches</a>
          <a href="#">Stories</a>
          <a href="#">Brands</a>
        </div>
      </div>
    </div>
  );
}