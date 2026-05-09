import { Phone, Mail, MapPin, Users, Clock, TrendingUp, Facebook } from "lucide-react";
import divyaImg from "@assets/WhatsApp_Image_2026-04-05_at_3.39.42_PM_(2)_1775553692871.jpeg";
import gyaneshImg from "@assets/WhatsApp_Image_2026-04-06_at_10.05.28_PM_(1)_1775553730628.jpeg";

const milestones = [
  { icon: <Users className="w-7 h-7" />, value: "1,100+", label: "Happy Clients" },
  { icon: <Clock className="w-7 h-7" />, value: "19 Yrs", label: "Experience" },
  { icon: <TrendingUp className="w-7 h-7" />, value: "120+ Cr", label: "Assets Managed" },
];


export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gray-50 py-14">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {milestones.map((m, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
                <div className="text-[#e8a020] flex justify-center mb-3">{m.icon}</div>
                <p className="text-2xl font-bold text-[#1a3a6b]">{m.value}</p>
                <p className="text-sm text-gray-500 mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Profiles */}
      <div className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-[#e8a020] text-sm font-semibold tracking-widest uppercase mb-3 text-center">Our Team</p>
          <h2 className="text-3xl font-bold text-[#1a3a6b] text-center mb-14" style={{ fontFamily: "var(--app-font-serif)" }}>
            The people behind your financial journey
          </h2>

          {/* Gyanesh Jain */}
          <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 mb-10">
            <div className="grid md:grid-cols-[280px_1fr]">
              <div className="bg-[#1a3a6b] flex flex-col items-center justify-start p-8 text-center">
                <img
                  src={gyaneshImg}
                  alt="Gyanesh Jain"
                  className="w-36 h-36 rounded-full object-cover object-top border-4 border-[#e8a020]/40 mb-5"
                />
                <h3 className="text-xl font-bold text-white">Gyanesh Jain</h3>
                <p className="text-[#e8a020] text-sm font-medium mt-1">Financial Advisor</p>
                <p className="text-white/60 text-xs mt-1">B.E. | MBA Finance</p>
              </div>
              <div className="p-8 space-y-4 text-gray-600 text-sm leading-relaxed">
                <p>
                  Gyanesh Jain holds a Bachelor of Engineering (B.E.) and an MBA in Finance, bringing a strong academic foundation to his financial expertise.
                </p>
                <p>
                  He began his career as an Equity Analyst with Sanlam, a South Africa-based firm, where he worked on emerging market analysis, gaining deep insights into global financial trends and investment strategies.
                </p>
                <p>
                  He further expanded his experience by contributing to the launch of mutual funds at Shriram Asset Management Company, gaining hands-on exposure to product development and the asset management industry.
                </p>
                <p>
                  Later, he worked with Misys as a Senior FP&A (Financial Planning & Analysis) professional, where he developed strong capabilities in financial planning, forecasting, and corporate finance.
                </p>
                <p>
                  With this rich and diverse experience in equity research, portfolio management, and financial planning, Gyanesh Jain transitioned into the field of independent financial advisory, where he now helps clients make informed and strategic financial decisions.
                </p>
                <p>
                  His educational background and professional journey enable him to deeply understand financial markets as well as client needs, ensuring personalized and effective financial solutions.
                </p>
              </div>
            </div>
          </div>

          {/* Divya Jain */}
          <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
            <div className="grid md:grid-cols-[280px_1fr]">
              <div className="bg-[#1a3a6b] flex flex-col items-center justify-start p-8 text-center">
                <img
                  src={divyaImg}
                  alt="Divya Jain"
                  className="w-36 h-36 rounded-full object-cover object-top border-4 border-[#e8a020]/40 mb-5"
                />
                <h3 className="text-xl font-bold text-white">Divya Jain</h3>
                <p className="text-[#e8a020] text-sm font-medium mt-1">Financial Advisor</p>
                <p className="text-white/60 text-xs mt-1">B.E. | MBA Finance</p>
              </div>
              <div className="p-8 space-y-4 text-gray-600 text-sm leading-relaxed">
                <p>
                  With 16 years of experience in the financial industry, I have built my practice around one mission: to help clients and families secure their present and acquire lasting financial freedom. My journey spans roles as a Stock Broker, Mutual Fund Advisor (MFD), Insurance Advisor, and Loan Advisor, giving me a holistic understanding of wealth creation, protection, and structured financial planning.
                </p>
                <p>
                  As a Mutual Fund Distributor, I focus on disciplined, goal-based investing and investor education, believing that consistency and clarity are the foundation of long-term success.
                </p>
                <p>
                  Beyond my individual practice, I am committed to contributing to the mutual fund community. I actively work with a group of 20 dedicated female MFDs, fostering a platform to learn, grow, and support one another. Over the past year, we have successfully conducted regular meetings with AMCs, strengthening knowledge-sharing and professional collaboration.
                </p>
                <p>
                  The foundation is strong, but the journey continues. My goal remains clear — to empower investors, uplift fellow advisors, and create meaningful financial freedom for every family I serve.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-[#e8a020] text-sm font-semibold tracking-widest uppercase mb-3 text-center">Get In Touch</p>
          <h2 className="text-3xl font-bold text-[#1a3a6b] text-center mb-12" style={{ fontFamily: "var(--app-font-serif)" }}>
            Let's talk about your future
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-8 text-center border border-gray-100">
              <Phone className="w-8 h-8 text-[#e8a020] mx-auto mb-4" />
              <h3 className="font-semibold text-[#1a3a6b] mb-2">WhatsApp Us</h3>
              <a
                href="https://wa.me/919886868488"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-gray-600 hover:text-[#e8a020] transition-colors"
              >
                +91 98868 68488
              </a>
              <a
                href="https://wa.me/919916755688"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-gray-600 hover:text-[#e8a020] transition-colors mt-1"
              >
                +91 99167 55688
              </a>
            </div>
            <a href="mailto:financial.lakshya@gmail.com" className="bg-white rounded-2xl p-8 text-center hover:bg-gray-100 transition-colors border border-gray-100">
              <Mail className="w-8 h-8 text-[#e8a020] mx-auto mb-4" />
              <h3 className="font-semibold text-[#1a3a6b] mb-1">Email Us</h3>
              <p className="text-sm text-gray-600">financial.lakshya@gmail.com</p>
            </a>
            <div className="bg-white rounded-2xl p-8 text-center border border-gray-100">
              <MapPin className="w-8 h-8 text-[#e8a020] mx-auto mb-4" />
              <h3 className="font-semibold text-[#1a3a6b] mb-1">Visit Us</h3>
              <p className="text-sm text-gray-600">Bangalore, Karnataka</p>
            </div>
            <a
              href="https://www.facebook.com/share/18Z8cS4bcG/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl p-8 text-center hover:bg-gray-100 transition-colors border border-gray-100"
            >
              <Facebook className="w-8 h-8 text-[#e8a020] mx-auto mb-4" />
              <h3 className="font-semibold text-[#1a3a6b] mb-1">Follow Us</h3>
              <p className="text-sm text-gray-600">Facebook Page</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
