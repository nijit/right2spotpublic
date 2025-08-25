import Link from 'next/link';
import { FaInstagram } from 'react-icons/fa';

export default function Header() {
  return (
    <header className="w-full flex items-center justify-between px-8 py-4 bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      {/* Left: Logo image */}
      <div className="flex-shrink-0">
        <Link href="/" legacyBehavior>
          <a>
            <img
              src="/logo.png"  // path relative to public folder
              alt="Right2Spot Logo"
              style={{ height: 80, width: 120 }} // adjust size accordingly
            />
          </a>
        </Link>
      </div>

      {/* Center: Navigation Links */}
      <nav className="hidden md:flex gap-10 text-gray-700 font-semibold text-lg">
        <Link href="#" legacyBehavior>
          <a className="hover:text-blue-600 transition">Home</a>
        </Link>
        <Link href="https://www.instagram.com/right2spot" legacyBehavior>
          <a
            className="hover:text-blue-600 transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </Link>
      </nav>

      {/* Right: Instagram Icon Button */}
      <a
        href="https://www.instagram.com/right2spot"
        target="_blank"
        rel="noopener noreferrer"
        className="ml-3 rounded-full bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 font-semibold flex items-center transition"
        title="Follow us on Instagram"
        aria-label="Instagram"
      >
        <FaInstagram className="text-xl md:mr-2" />
        <span className="hidden md:inline">Follow on Instagram</span>
      </a>
    </header>
  );
}
