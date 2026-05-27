export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:flex sm:items-center sm:justify-between">
        <div className="mb-4 sm:mb-0">
          <div className="text-lg font-semibold text-emerald-700">She Can <span className="text-pink-500">Foundation</span></div>
          <div className="text-sm text-gray-600">Empowering women through education and community support.</div>
        </div>

        <div className="flex gap-6 items-center">
          <a href="#home" className="text-gray-700 hover:text-emerald-600">Home</a>
          <a href="#about" className="text-gray-700 hover:text-emerald-600">About</a>
          <a href="#join-us" className="text-gray-700 hover:text-emerald-600">Join Us</a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-6 text-sm text-gray-500 text-center">© {new Date().getFullYear()} She Can Foundation. All rights reserved.</div>
    </footer>
  );
    }
