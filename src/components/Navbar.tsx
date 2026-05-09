import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Phone, Menu, X } from "lucide-react";
import logo from "@assets/WhatsApp_Image_2026-04-05_at_3.20.22_PM_(1)_1775552775874.jpeg";

export default function Navbar() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/calculators", label: "Calculators" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <img src={logo} alt="Lakshya Financial" className="h-10 w-10 object-contain rounded" />
            <div className="flex flex-col">
              <span className="font-bold text-lg text-[#1a3a6b] leading-tight">Lakshya Financial</span>
              <span className="text-xs text-[#e8a020] font-medium leading-tight">An AMFI Registered Mutual Fund Distributor</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://gyaneshjain637353.iciciprulifepartner.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 border border-[#e8a020] text-[#1a3a6b] text-sm rounded font-medium hover:bg-[#e8a020]/10 transition-colors"
            >
              ICICI Pru Life Insurance
            </a>
          </div>

          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-[#e8a020] ${
                  location === link.href ? "text-[#e8a020]" : "text-[#1a3a6b]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://wa.me/919886868488"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-[#1a3a6b] hover:text-[#e8a020] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#e8a020]" />
              +91 98868 68488
            </a>
            <a
              href="https://www.ifaplanet.com/login.php"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 bg-[#e8a020] text-white text-sm font-semibold rounded hover:bg-[#c98816] transition-colors"
            >
              Login
            </a>
          </div>

          <button
            className="md:hidden p-2 text-[#1a3a6b]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4">
          <a
            href="https://gyaneshjain637353.iciciprulifepartner.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border border-[#e8a020] text-[#1a3a6b] text-sm rounded font-medium text-center"
          >
            ICICI Pru Life Insurance
          </a>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#1a3a6b] py-1"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a href="https://wa.me/919886868488" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[#1a3a6b]">
            <Phone className="w-4 h-4 text-[#e8a020]" />
            +91 98868 68488
          </a>
          <a
            href="https://www.ifaplanet.com/login.php"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 bg-[#e8a020] text-white text-sm font-semibold rounded w-full text-center block"
          >
            Login
          </a>
        </div>
      )}
    </nav>
  );
}
