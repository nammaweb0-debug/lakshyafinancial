import { useState } from "react";
import { Calculator, TrendingUp } from "lucide-react";

function formatINR(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const monthlyRate = interestRate / 12 / 100;
  const months = tenure * 12;
  const emi = months > 0
    ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1)
    : 0;
  const totalPayment = emi * months;
  const totalInterest = totalPayment - loanAmount;

  const principalPct = (loanAmount / totalPayment) * 100;
  const interestPct = (totalInterest / totalPayment) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-11 h-11 bg-[#1a3a6b]/10 rounded-xl flex items-center justify-center">
          <Calculator className="w-6 h-6 text-[#1a3a6b]" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#1a3a6b]">EMI Calculator</h2>
          <p className="text-sm text-gray-500">Home, Auto & Personal Loans</p>
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">Loan Amount</label>
            <span className="text-sm font-bold text-[#1a3a6b]">₹{loanAmount.toLocaleString("en-IN")}</span>
          </div>
          <input
            type="range"
            min={50000}
            max={10000000}
            step={50000}
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#e8a020]"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1.5">
            <span>₹50K</span><span>₹1 Cr</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">Interest Rate (p.a.)</label>
            <span className="text-sm font-bold text-[#e8a020]">{interestRate}%</span>
          </div>
          <input
            type="range"
            min={5}
            max={20}
            step={0.1}
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#e8a020]"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1.5">
            <span>5%</span><span>20%</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">Loan Tenure</label>
            <span className="text-sm font-bold text-[#1a3a6b]">{tenure} yrs</span>
          </div>
          <input
            type="range"
            min={1}
            max={30}
            step={1}
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#e8a020]"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1.5">
            <span>1 yr</span><span>30 yrs</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-8">
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">Monthly EMI</p>
          <p className="text-lg font-bold text-[#1a3a6b]">₹{Math.round(emi).toLocaleString("en-IN")}</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">Total Interest</p>
          <p className="text-lg font-bold text-[#e8a020]">{formatINR(totalInterest)}</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">Total Payment</p>
          <p className="text-lg font-bold text-[#1a3a6b]">{formatINR(totalPayment)}</p>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[#1a3a6b] inline-block" /> Principal</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[#e8a020] inline-block" /> Interest</span>
        </div>
        <div className="h-3 rounded-full overflow-hidden bg-gray-100 flex">
          <div
            className="h-full bg-[#1a3a6b] transition-all duration-500"
            style={{ width: `${principalPct}%` }}
          />
          <div
            className="h-full bg-[#e8a020] transition-all duration-500"
            style={{ width: `${interestPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function SIPCalculator() {
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const months = years * 12;
  const monthlyRate = rate / 12 / 100;
  const maturity = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
  const invested = monthly * months;
  const gains = maturity - invested;

  const investedPct = (invested / maturity) * 100;
  const gainsPct = (gains / maturity) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-11 h-11 bg-[#e8a020]/10 rounded-xl flex items-center justify-center">
          <TrendingUp className="w-6 h-6 text-[#e8a020]" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#1a3a6b]">SIP Calculator</h2>
          <p className="text-sm text-gray-500">Systematic Investment Plan</p>
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">Monthly Investment</label>
            <span className="text-sm font-bold text-[#e8a020]">₹{monthly.toLocaleString("en-IN")}</span>
          </div>
          <input
            type="range"
            min={500}
            max={100000}
            step={500}
            value={monthly}
            onChange={(e) => setMonthly(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#e8a020]"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1.5">
            <span>₹500</span><span>₹1L</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">Expected Return (p.a.)</label>
            <span className="text-sm font-bold text-[#e8a020]">{rate}%</span>
          </div>
          <input
            type="range"
            min={6}
            max={30}
            step={0.5}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#e8a020]"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1.5">
            <span>6%</span><span>30%</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-gray-700">Investment Period</label>
            <span className="text-sm font-bold text-[#1a3a6b]">{years} yrs</span>
          </div>
          <input
            type="range"
            min={1}
            max={40}
            step={1}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#e8a020]"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1.5">
            <span>1 yr</span><span>40 yrs</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-8">
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">Invested</p>
          <p className="text-lg font-bold text-[#1a3a6b]">{formatINR(invested)}</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">Est. Gains</p>
          <p className="text-lg font-bold text-[#e8a020]">{formatINR(gains)}</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 mb-1">Maturity Value</p>
          <p className="text-lg font-bold text-[#e8a020]">{formatINR(maturity)}</p>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[#1a3a6b] inline-block" /> Invested</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[#e8a020] inline-block" /> Gains</span>
        </div>
        <div className="h-3 rounded-full overflow-hidden bg-gray-100 flex">
          <div
            className="h-full bg-[#1a3a6b] transition-all duration-500"
            style={{ width: `${investedPct}%` }}
          />
          <div
            className="h-full bg-[#e8a020] transition-all duration-500"
            style={{ width: `${gainsPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default function Calculators() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#1a3a6b] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-[#e8a020] text-sm font-semibold tracking-widest uppercase mb-3">Plan Your Finances</p>
          <h1 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "var(--app-font-serif)" }}>
            Smart calculators for a smarter financial future
          </h1>
          <p className="text-white/70 text-lg">
            Use our interactive calculators to plan your EMIs and SIP investments — all in one place.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <EMICalculator />
          <SIPCalculator />
        </div>

        <div className="mt-12 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-[#1a3a6b] mb-2" style={{ fontFamily: "var(--app-font-serif)" }}>Disclaimer</h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            The results provided by these calculators are for illustrative purposes only and are based on the inputs provided. 
            Actual EMIs and returns may vary based on the lender's/fund's terms and market conditions. 
            Please consult a certified financial advisor before making any financial decisions. 
            Mutual fund investments are subject to market risks. Past performance is not a guarantee of future returns.
          </p>
        </div>
      </div>
    </div>
  );
}
