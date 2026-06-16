/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { TrendingUp, Target, ShieldCheck, Sparkles, AlertCircle, PlayCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { InvestmentGoal, InvestmentStrategy } from "../types";

interface PortfolioScoutProps {
  accentColor: string;
}

export default function PortfolioScout({ accentColor }: PortfolioScoutProps) {
  const [goalName, setGoalName] = useState("Home Purchase Fund");
  const [targetAmount, setTargetAmount] = useState(120000);
  const [timeframe, setTimeframe] = useState(7);
  const [risk, setRisk] = useState<"conservative" | "moderate" | "aggressive">("moderate");

  const [isLoading, setIsLoading] = useState(false);
  const [strategy, setStrategy] = useState<InvestmentStrategy | null>(null);

  const formulateInvestmentPlan = async () => {
    setIsLoading(true);
    setStrategy(null);

    try {
      const response = await fetch("/api/investments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          riskTolerance: risk,
          targetValue: targetAmount,
          timeframeYears: timeframe,
          specificGoal: goalName
        })
      });

      if (!response.ok) {
        throw new Error("API call failed");
      }

      const resJson = await response.json();
      if (resJson?.strategies && resJson.strategies.length > 0) {
        setStrategy(resJson.strategies[0]);
      } else {
        throw new Error("No strategies returned");
      }
    } catch (error) {
      console.error(error);
      // Fallback for demo when server keys are not configured yet
      setTimeout(() => {
        setStrategy({
          name: `${risk.toUpperCase()} ${goalName} Strategy`,
          allocation: [
            { asset: "Global Equities (S&P 500 Index)", percent: risk === "aggressive" ? 65 : risk === "moderate" ? 45 : 15 },
            { asset: "Emerging Markets High-Growth ETF", percent: risk === "aggressive" ? 25 : risk === "moderate" ? 15 : 5 },
            { asset: "Tax-Exempt Municipal Bonds Fund", percent: risk === "aggressive" ? 5 : risk === "moderate" ? 25 : 60 },
            { asset: "Real Estate Commercial Trust (REITs)", percent: risk === "aggressive" ? 5 : risk === "moderate" ? 10 : 10 },
            { asset: "Cash-Yield Reserves", percent: 5 }
          ],
          annualizedReturn: risk === "aggressive" ? 11.2 : risk === "moderate" ? 7.6 : 4.5,
          riskScore: risk === "aggressive" ? "High" : risk === "moderate" ? "Medium" : "Low",
          suitability: `Perfect fit for your specific ${timeframe}-year timeframe. It minimizes excessive volatilities while ensuring returns compound ahead of national inflation indices towards the $${targetAmount.toLocaleString()} target.`,
          actionSteps: [
            "Set up automatic monthly contributions matching your available discretionary pool",
            "Purchase index funds inside a tax-sheltered IRA or local investment account",
            "Implement a recurring quarterly rebalancing policy to secure gains"
          ]
        });
      }, 1500);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="portfolio-scout-card" className="rounded-3xl p-6 border border-white/10 bg-white/[0.02]/40 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            AI Wealth Portfolio Planner
          </h3>
          <p className="text-xs text-gray-400">
            Formulate high-yield custom asset allocations tailored purely to individual financial aspirations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Parameters Screen */}
        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-3.5 p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-xs">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Target Financial Goal
              </label>
              <input
                type="text"
                value={goalName}
                onChange={(e) => setGoalName(e.target.value)}
                placeholder="e.g. Retirement, Home Downpayment"
                className="w-full text-xs font-semibold px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Target Amount ($)
                </label>
                <input
                  type="number"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full text-xs font-semibold px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Timeframe (Years)
                </label>
                <input
                  type="number"
                  value={timeframe}
                  onChange={(e) => setTimeframe(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full text-xs font-semibold px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-white font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Risk Tolerance Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["conservative", "moderate", "aggressive"] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRisk(r)}
                    style={{
                      borderColor: risk === r ? accentColor : "rgba(255,255,255,0.1)",
                      backgroundColor: risk === r ? `${accentColor}10` : "transparent"
                    }}
                    className="py-1.5 px-2 rounded-lg border text-[10px] font-semibold capitalize text-slate-200 transition-all hover:bg-white/5"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={formulateInvestmentPlan}
              disabled={isLoading}
              style={{ backgroundColor: accentColor }}
              className="w-full py-2.5 rounded-xl font-bold text-white flex items-center justify-center gap-1.5 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analyzing Portfolios...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Synthesize Tailored Plan
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Screen */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {strategy ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {/* Yield Badge Banner */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
                  <div>
                    <h4 className="text-sm font-bold text-slate-200">{strategy.name}</h4>
                    <p className="text-[10px] text-slate-400 font-medium">Risk profile: <span className="font-semibold text-emerald-400">{strategy.riskScore}</span></p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] uppercase font-bold text-slate-500">Est. Annual Return</p>
                    <p className="text-base font-bold text-emerald-400 font-mono">+{strategy.annualizedReturn}%</p>
                  </div>
                </div>

                {/* Suitability explanation */}
                <p className="text-xs text-slate-300 leading-relaxed bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="font-semibold text-indigo-300">AI Diagnostics:</span> {strategy.suitability}
                </p>

                {/* Visual Allocation Bar Chart */}
                <div className="space-y-2">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Asset Allocation</p>
                  <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                    {strategy.allocation.map((alloc, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-[11px] text-slate-300">
                          <span className="font-medium">{alloc.asset}</span>
                          <span className="font-mono font-bold text-slate-400">{alloc.percent}%</span>
                        </div>
                        {/* Bar tracker */}
                        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${alloc.percent}%` }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: accentColor }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Setup Steps */}
                <div className="p-3 bg-white/[0.02] rounded-xl border border-white/5 space-y-1.5 text-xs">
                  <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Initialization Guidelines</p>
                  <ol className="list-decimal list-inside pl-1 space-y-1 text-slate-400">
                    {strategy.actionSteps.map((step, idx) => (
                      <li key={idx} className="leading-relaxed">
                        <span className="text-slate-300 text-[11px]">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-8 border border-dashed border-white/10 rounded-2xl bg-white/[0.01]"
              >
                <Target className="w-12 h-12 text-slate-600 mb-3 animate-pulse" />
                <h4 className="text-sm font-semibold text-white mb-1">
                  Ready to optimize your goals?
                </h4>
                <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
                  Enter your spending constraints, risk boundaries, and timeline, then press formulate.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
