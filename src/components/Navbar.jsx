"use client";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="font-extrabold text-2xl text-blue-600">
          Humanizer
        </div>

        {/* Right side (menu + buttons) */}
        <div className="flex items-center space-x-6">
          <a href="#home" className="text-gray-700 font-medium hover:text-blue-600 transition-colors">
            Home
          </a>
          <a href="#howitworks" className="text-gray-700 font-medium hover:text-blue-600 transition-colors">
            How it Works
          </a>
          <a href="#pricing" className="text-gray-700 font-medium hover:text-blue-600 transition-colors">
            Pricing
          </a>

          <button className="ml-4 border border-blue-600 text-blue-600 px-4 py-1.5 rounded-lg font-semibold hover:bg-blue-50 transition">
            Login
          </button>
          <button className="bg-blue-600 text-white px-4 py-1.5 rounded-lg font-semibold hover:bg-blue-700 transition">
            Sign up
          </button>
        </div>
      </div>
    </nav>
  );
}