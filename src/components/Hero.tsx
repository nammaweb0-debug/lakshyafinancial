import { Link } from "wouter";
import { MapPin, ArrowRight, Users, TrendingUp, BarChart3, IndianRupee } from "lucide-react";
import familyImg from "@assets/WhatsApp_Image_2026-04-06_at_9.49.28_PM_(1)_1775552441788.jpeg";

export default function Hero() {
  const stats = [
    { icon: <Users className="w-5 h-5" />, value: "1,100+", label: "Happy Clients" },
    { icon: <MapPin className="w-5 h-5" />, value: "19 Yrs", label: "Experience" },
    { icon: <TrendingUp className="w-5 h-5" />, value: "1,400+", label: "Active SIPs" },
    { icon: <BarChart3 className="w-5 h-5" />, value: "120+ Cr", label: "Assets Under Management" },
  ];

  return (
    <section className="relative min-h-[540px] flex flex-col overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={familyImg} alt="Family" className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-[#0f2347]/65" />
      </div>

      <div className="relative z-10 flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 grid lg:grid-cols-2 gap-8 items-center">
        <div className="text-white">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 border border-white/20 rounded-full text-sm text-white/90 mb-8">
            <MapPin className="w-3.5 h-3.5 text-[#e8a020]" />
            Independent
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold leading-tight mb-6" style={{ fontFamily: "var(--app-font-serif)" }}>
            Protecting what<br />
            matters most to{" "}
            <em className="text-[#e8a020] not-italic font-bold">you.</em>
          </h1>

          <p className="text-white/80 text-lg leading-relaxed mb-10 max-w-lg">
            We're not a call center. We're your neighbors. For over 19 years, we've
            helped families and businesses navigate insurance with clear talk,
            honest advice, and coverage that actually fits.
          </p>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#e8a020] hover:bg-[#c98816] text-white font-semibold rounded transition-colors"
          >
            View Our Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="hidden lg:flex items-center justify-center">
          <div className="relative">
            <div className="w-80 h-80 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <div className="w-64 h-64 rounded-full bg-white/8 border border-white/15 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-[#e8a020]/20 border-2 border-[#e8a020]/40 flex items-center justify-center text-white text-center p-6">
                  <div>
                    <IndianRupee className="w-10 h-10 text-[#e8a020] mx-auto mb-2" />
                    <p className="text-sm font-semibold text-white/90">Trusted Financial Partner</p>
                    <p className="text-xs text-white/60 mt-1">Trusted Advisor</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute top-4 right-4 w-14 h-14 rounded-full bg-[#e8a020] flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div className="absolute bottom-10 left-2 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-[#e8a020]" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 bg-[#0f2347]/80 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-3 text-white">
                <div className="text-[#e8a020] shrink-0">{stat.icon}</div>
                <div>
                  <p className="text-lg font-bold leading-tight">{stat.value}</p>
                  <p className="text-xs text-white/60">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
