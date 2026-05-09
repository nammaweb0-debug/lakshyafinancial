import { Home, Shield, Heart, Users, Car, TrendingUp, BarChart2, BookOpen, LineChart, Phone } from "lucide-react";

const services = [
  {
    icon: <Home className="w-8 h-8" />,
    title: "Home Loans",
    description: "We help you find seamless home loan solutions to your needs. We guide you through every step, from eligibility to final documentation.",
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=300&fit=crop",
    features: ["Low interest rates", "Quick approval process", "Expert loan guidance", "Documentation support"],
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Life Insurance",
    description: "Secure your family's financial future with the right life cover. We help you understand your options from leading insurance providers.",
    img: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&h=300&fit=crop",
    features: ["Term plans", "ULIP solutions", "Endowment plans", "Child insurance"],
    link: "https://gyaneshjain637353.iciciprulifepartner.com/",
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Health Insurance",
    description: "We compare plans to find the best health cover for individuals and families. We compare plans to find the right coverage at the right premium.",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=300&fit=crop",
    features: ["Individual & family floater", "Critical illness cover", "Cashless hospitalization", "No claim bonus"],
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Group Insurance",
    description: "Protect your entire workforce with group health and life insurance policies. Cost-effective solutions designed to suit businesses of all sizes.",
    img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=300&fit=crop",
    features: ["Group health plans", "Group life cover", "Keyman insurance", "Employee benefits"],
  },
  {
    icon: <Car className="w-8 h-8" />,
    title: "Vehicle Insurance",
    description: "Comprehensive vehicle insurance options for cars, bikes, and commercial vehicles. Fast claims, wide network, and best coverage at great value.",
    img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&h=300&fit=crop",
    features: ["Comprehensive cover", "Third-party liability", "Roadside assistance", "Cashless repairs"],
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "Financial Planning",
    description: "Achieve your long-term financial goals — retirement, education, wealth creation. We align your investments to your life and long-term goals.",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=300&fit=crop",
    features: ["Retirement planning", "Education planning", "Wealth management", "Tax optimization"],
  },
  {
    icon: <BarChart2 className="w-8 h-8" />,
    title: "Mutual Funds",
    description: "We help you invest in the right mutual funds based on your risk appetite and time horizon.",
    img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=300&fit=crop",
    features: ["SIP investments", "Lump sum investing", "ELSS tax saving", "Portfolio review"],
  },
  {
    icon: <BookOpen className="w-8 h-8" />,
    title: "Bonds",
    description: "Safe, fixed-income investment options including government bonds, corporate bonds, and tax-saving bonds.",
    img: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=300&fit=crop",
    features: ["Government bonds", "Corporate bonds", "Tax-free bonds", "Sovereign gold bonds"],
  },
  {
    icon: <LineChart className="w-8 h-8" />,
    title: "Stock Broking",
    description: "Expert guidance for equity investments. Whether you are a first-time investor or research-based trader.",
    img: "https://images.unsplash.com/photo-1642790551116-18e150f248e3?w=600&h=300&fit=crop",
    features: ["Demat account", "Research & analysis", "IPO investments", "Portfolio tracking"],
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#1a3a6b] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4" style={{ fontFamily: "var(--app-font-serif)" }}>
            Everything you need to{" "}
            <em className="text-[#e8a020] not-italic italic">grow</em>{" "}
            &amp;{" "}
            <em className="text-[#e8a020] not-italic italic">protect.</em>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            From insurance to investments, we offer a complete suite of financial services — all under one roof, with honest service you can count on.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-[#1a3a6b]/40" />
                <div className="absolute bottom-4 left-4 flex items-center gap-3">
                  <div className="w-11 h-11 bg-[#e8a020] rounded-lg flex items-center justify-center text-white shadow-lg">
                    {service.icon}
                  </div>
                  <h3 className="text-white font-bold text-lg">{service.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#e8a020] shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                {service.link && (
                  <a
                    href={service.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 w-full py-2.5 bg-[#1a3a6b] text-white text-sm font-semibold rounded hover:bg-[#0f2347] transition-colors block text-center"
                  >
                    Learn More
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#1a3a6b] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "var(--app-font-serif)" }}>
            Not sure which service is right for you?
          </h2>
          <p className="text-white/70 mb-8">
            Talk to our advisors today. We'll understand your needs and recommend the best options — no sales pressure, just honest advice.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/919886868488"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#e8a020] hover:bg-[#c98816] text-white font-semibold rounded transition-colors"
            >
              <Phone className="w-5 h-5" />
              +91 98868 68488
            </a>
            <a
              href="https://wa.me/919916755688"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded transition-colors border border-white/30"
            >
              <Phone className="w-5 h-5" />
              +91 99167 55688
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
