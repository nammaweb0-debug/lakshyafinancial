import { Link } from "wouter";
import { ArrowRight, Home, Shield, Heart, Users, Car, TrendingUp, BarChart2, BookOpen, LineChart } from "lucide-react";

const services = [
  {
    icon: <Home className="w-6 h-6" />,
    title: "Home Loans",
    description: "We help you find seamless home loan solutions to your needs. We guide you through every step, from eligibility to final documentation.",
    bg: "from-blue-50 to-blue-100",
    iconBg: "bg-blue-500",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=200&fit=crop",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Life Insurance",
    description: "Secure your family's financial future with the right life cover. We help you understand your options from leading insurance providers.",
    bg: "from-purple-50 to-purple-100",
    iconBg: "bg-purple-500",
    img: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&h=200&fit=crop",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Health Insurance",
    description: "We compare plans to find the best health cover for individuals and families. We compare plans to find the right coverage at the right premium.",
    bg: "from-red-50 to-red-100",
    iconBg: "bg-red-500",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=200&fit=crop",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Group Insurance",
    description: "Protect your entire workforce with group health and life insurance policies. Cost-effective solutions designed to suit businesses of all sizes.",
    bg: "from-green-50 to-green-100",
    iconBg: "bg-green-500",
    img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=200&fit=crop",
  },
  {
    icon: <Car className="w-6 h-6" />,
    title: "Vehicle Insurance",
    description: "Comprehensive vehicle insurance options for cars, bikes, and commercial vehicles. Fast claims, wide network, and best coverage at great value.",
    bg: "from-yellow-50 to-yellow-100",
    iconBg: "bg-yellow-500",
    img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=200&fit=crop",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Financial Planning",
    description: "Achieve your long-term financial goals — retirement, education, wealth creation. We align your investments to your life and long-term goals.",
    bg: "from-indigo-50 to-indigo-100",
    iconBg: "bg-indigo-500",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=200&fit=crop",
  },
  {
    icon: <BarChart2 className="w-6 h-6" />,
    title: "Mutual Funds",
    description: "We help you invest in the right mutual funds — we help you invest in the right mutual fund scheme based on your risk appetite and time horizon.",
    bg: "from-orange-50 to-orange-100",
    iconBg: "bg-orange-500",
    img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=200&fit=crop",
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "Bonds",
    description: "Safe, fixed-income investment options including government bonds, corporate bonds, and tax-saving bonds to help earn stable returns.",
    bg: "from-teal-50 to-teal-100",
    iconBg: "bg-teal-500",
    img: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=200&fit=crop",
  },
  {
    icon: <LineChart className="w-6 h-6" />,
    title: "Stock Broking",
    description: "Expert guidance for equity investments. Whether you are a first-time investor or research-based trader, we'll get you connected.",
    bg: "from-pink-50 to-pink-100",
    iconBg: "bg-pink-500",
    img: "https://images.unsplash.com/photo-1642790551116-18e150f248e3?w=400&h=200&fit=crop",
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1a3a6b] mb-4" style={{ fontFamily: "var(--app-font-serif)" }}>
            Everything you need to{" "}
            <em className="text-[#e8a020] not-italic italic">grow</em>{" "}
            &amp;{" "}
            <em className="text-[#e8a020] not-italic italic">protect.</em>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            From insurance to investments, we offer a complete suite of financial services — all under one roof, with honest service you can count on.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 group">
              <div className="relative h-44 overflow-hidden">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#1a3a6b]/30" />
                <div className={`absolute top-3 left-3 w-10 h-10 ${service.iconBg} rounded-lg flex items-center justify-center text-white shadow-lg`}>
                  {service.icon}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-[#1a3a6b] text-base mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a3a6b] text-white font-semibold rounded hover:bg-[#0f2347] transition-colors"
          >
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
