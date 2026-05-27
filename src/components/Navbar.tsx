import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-40 bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#" className="text-lg font-semibold text-emerald-700">She Can <span className="text-pink-500">Foundation</span></a>

        <div className="hidden md:flex items-center gap-6">
          <a href="#home" className="text-gray-700 hover:text-emerald-600">Home</a>
          <a href="#about" className="text-gray-700 hover:text-emerald-600">About</a>
          <a href="#join-us" className="text-white bg-emerald-600 px-4 py-2 rounded-md hover:bg-emerald-700">Join Us</a>
        </div>

        <button className="md:hidden text-gray-700" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-3 flex flex-col gap-2">
            <a href="#home" className="text-gray-700">Home</a>
            <a href="#about" className="text-gray-700">About</a>
            <a href="#join-us" className="text-emerald-700 font-semibold">Join Us</a>
          </div>
        </div>
      )}
    </nav>
  );
}