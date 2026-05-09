import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const quotes = [
  {
    text: "In investing, what is comfortable is rarely profitable.",
    author: "Robert Arnott",
    title: "Founder, Research Affiliates",
    avatar: "RA",
  },
  {
    text: "The stock market is filled with individuals who know the price of everything, but the value of nothing.",
    author: "Philip Fisher",
    title: "Legendary Growth Investor",
    avatar: "PF",
  },
  {
    text: "An investment in knowledge pays the best interest.",
    author: "Benjamin Franklin",
    title: "Founding Father & Polymath",
    avatar: "BF",
  },
  {
    text: "The individual investor should act consistently as an investor and not as a speculator.",
    author: "Benjamin Graham",
    title: "Father of Value Investing",
    avatar: "BG",
  },
  {
    text: "Financial peace isn't the acquisition of stuff. It's learning to live on less than you make.",
    author: "Dave Ramsey",
    title: "Personal Finance Expert",
    avatar: "DR",
  },
  {
    text: "Do not save what is left after spending; instead spend what is left after saving.",
    author: "Warren Buffett",
    title: "Chairman, Berkshire Hathaway",
    avatar: "WB",
  },
  {
    text: "The four most dangerous words in investing are: 'this time it's different.'",
    author: "Sir John Templeton",
    title: "Pioneer Global Investor",
    avatar: "JT",
  },
  {
    text: "Wide diversification is only required when investors do not understand what they are doing.",
    author: "Warren Buffett",
    title: "Chairman, Berkshire Hathaway",
    avatar: "WB",
  },
  {
    text: "It's not how much money you make, but how much money you keep.",
    author: "Robert Kiyosaki",
    title: "Author, Rich Dad Poor Dad",
    avatar: "RK",
  },
];

export default function QuotesCarousel() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = (index: number) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((index + quotes.length) % quotes.length);
      setAnimating(false);
    }, 200);
  };

  useEffect(() => {
    const timer = setInterval(() => goTo(current + 1), 5000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#e8a020] uppercase mb-3">Words of Wisdom</p>
        <h2 className="text-3xl font-bold text-[#1a3a6b] mb-14" style={{ fontFamily: "var(--app-font-serif)" }}>
          Quotes on Investing & Financial Protection
        </h2>

        <div className="relative flex items-center justify-center gap-4">
          <button
            onClick={() => goTo(current - 1)}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-[#1a3a6b] hover:border-[#1a3a6b] transition-colors shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            className="flex-1 min-h-[180px] flex flex-col items-center justify-center transition-opacity duration-200"
            style={{ opacity: animating ? 0 : 1 }}
          >
            <Quote className="w-10 h-10 text-[#e8a020] mb-6" />
            <p className="text-xl italic text-gray-700 mb-8 leading-relaxed" style={{ fontFamily: "var(--app-font-serif)" }}>
              "{quotes[current].text}"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#1a3a6b] flex items-center justify-center text-white font-bold text-sm">
                {quotes[current].avatar}
              </div>
              <div className="text-left">
                <p className="font-semibold text-[#1a3a6b]">{quotes[current].author}</p>
                <p className="text-sm text-gray-500">{quotes[current].title}</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => goTo(current + 1)}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-[#1a3a6b] hover:border-[#1a3a6b] transition-colors shrink-0"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 mt-10">
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-[#e8a020]" : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
