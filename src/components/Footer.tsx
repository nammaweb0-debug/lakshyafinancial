import { Link } from "wouter";
import { Phone, Mail, MapPin, Facebook } from "lucide-react";
import logo from "@assets/WhatsApp_Image_2026-04-05_at_3.20.22_PM_(1)_1775552775874.jpeg";

export default function Footer() {
  return (
    <footer className="bg-[#0f2347] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <img src={logo} alt="Lakshya Financial" className="h-10 w-10 object-contain rounded bg-white" />
              <span className="font-bold text-lg">Lakshya Financial</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Your trusted financial partner for over 19 years. Honest advice, clear coverage, real results.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest text-[#e8a020] mb-5">Services</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              {["Home Loans", "Life Insurance", "Health Insurance", "Vehicle Insurance", "Mutual Funds", "Financial Planning"].map((s) => (
                <li key={s}>
                  <Link href="/services" className="hover:text-[#e8a020] transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest text-[#e8a020] mb-5">Quick Links</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              <li><Link href="/" className="hover:text-[#e8a020] transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-[#e8a020] transition-colors">Services</Link></li>
              <li><Link href="/calculators" className="hover:text-[#e8a020] transition-colors">Calculators</Link></li>
              <li><Link href="/about" className="hover:text-[#e8a020] transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest text-[#e8a020] mb-5">Contact</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li>
                <a href="https://wa.me/919886868488" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-[#e8a020] transition-colors">
                  <Phone className="w-4 h-4 text-[#e8a020] shrink-0" />
                  +91 98868 68488
                </a>
              </li>
              <li>
                <a href="https://wa.me/919916755688" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-[#e8a020] transition-colors">
                  <Phone className="w-4 h-4 text-[#e8a020] shrink-0" />
                  +91 99167 55688
                </a>
              </li>
              <li>
                <a href="mailto:financial.lakshya@gmail.com" className="flex items-center gap-2.5 hover:text-[#e8a020] transition-colors">
                  <Mail className="w-4 h-4 text-[#e8a020] shrink-0" />
                  financial.lakshya@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#e8a020] shrink-0 mt-0.5" />
                Bangalore, Karnataka, India
              </li>
              <li>
                <a
                  href="https://www.facebook.com/share/18Z8cS4bcG/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[#e8a020] transition-colors"
                >
                  <Facebook className="w-4 h-4 text-[#e8a020] shrink-0" />
                  Facebook Page
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Lakshya Financial. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            IRDAI Registered | AMFI ARN Holder
          </p>
        </div>
      </div>
    </footer>
  );
}
