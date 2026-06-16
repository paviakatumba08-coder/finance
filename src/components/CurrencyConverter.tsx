/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { DollarSign, ArrowRightLeft, TrendingUp, Info, HelpCircle, Search, Earth } from "lucide-react";
import { EXCHANGE_RATES, convertCurrency } from "../data";
import { ExchangeRate } from "../types";

interface CurrencyConverterProps {
  accentColor: string;
}

export default function CurrencyConverter({ accentColor }: CurrencyConverterProps) {
  const [amount, setAmount] = useState<number>(100);
  const [fromCode, setFromCode] = useState<string>("USD");
  const [toCode, setToCode] = useState<string>("EUR");
  const [searchQuery, setSearchQuery] = useState("");

  const fromRateObj = EXCHANGE_RATES.find((r) => r.code === fromCode) || EXCHANGE_RATES[0];
  const toRateObj = EXCHANGE_RATES.find((r) => r.code === toCode) || EXCHANGE_RATES[1];

  // Convert amount
  const convertedValue = convertCurrency(amount, fromRateObj.rate, toRateObj.rate);

  // Switch rates quickly
  const swapCurrencies = () => {
    setFromCode(toCode);
    setToCode(fromCode);
  };

  // Common quick pricing matrices for international purchases (quotation sheet)
  const commonQuotations = [25, 49, 99, 299, 999];

  // Filter exchange rates list for the search table
  const filteredRates = EXCHANGE_RATES.filter(
    (r) =>
      r.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="currency-converter-card" className="rounded-3xl p-6 border border-white/10 bg-white/[0.02]/40 backdrop-blur-md">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Earth className="w-5 h-5 text-teal-400" />
            International Quotations & Rates
          </h3>
          <p className="text-xs text-gray-400">
            Compare pricing for international purchases across 13 major economies instantly.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-6">
        {/* Interactive Converter Portal */}
        <div className="md:col-span-7 space-y-4">
          <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl space-y-3.5">
            {/* Input Row */}
            <div className="flex flex-col sm:flex-row gap-3 items-end">
              <div className="flex-1 w-full">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Source Amount
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-xs">
                    {fromRateObj.symbol}
                  </span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full text-sm font-semibold pl-8 pr-3 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:ring-1 focus:ring-teal-500 font-mono"
                  />
                </div>
              </div>

              {/* Source Selector */}
              <div className="w-full sm:w-[150px]">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  From Country
                </label>
                <select
                  value={fromCode}
                  onChange={(e) => setFromCode(e.target.value)}
                  className="w-full text-xs font-semibold px-3 py-3 rounded-xl bg-neutral-900 border border-white/10 text-white focus:outline-none"
                >
                  {EXCHANGE_RATES.map((rate) => (
                    <option key={rate.code} value={rate.code}>
                      {rate.flag} {rate.code} ({rate.country})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Swap Trigger banner */}
            <div className="flex items-center justify-center p-0.5">
              <button
                onClick={swapCurrencies}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-teal-400 transition-colors border border-white/10 hover:border-teal-400/20 active:scale-95"
              >
                <ArrowRightLeft className="w-4 h-4" />
              </button>
            </div>

            {/* Output Row */}
            <div className="flex flex-col sm:flex-row gap-3 items-end">
              <div className="flex-1 w-full">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Converted Quotation
                </label>
                <div className="relative bg-emerald-500/5 rounded-xl border border-emerald-500/10 py-2 px-3.5 flex items-center justify-between min-h-[38px]">
                  <span className="text-xs text-slate-400 font-medium">Value</span>
                  <span className="text-sm font-bold text-emerald-400 font-mono">
                    {toRateObj.symbol} {convertedValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              {/* Destination Selector */}
              <div className="w-full sm:w-[150px]">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  To Country
                </label>
                <select
                  value={toCode}
                  onChange={(e) => setToCode(e.target.value)}
                  className="w-full text-xs font-semibold px-3 py-3 rounded-xl bg-neutral-900 border border-white/10 text-white focus:outline-none"
                >
                  {EXCHANGE_RATES.map((rate) => (
                    <option key={rate.code} value={rate.code}>
                      {rate.flag} {rate.code} ({rate.country})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Quick Quotation references */}
          <div className="p-3.5 bg-sky-500/5 rounded-xl border border-sky-400/10">
            <h4 className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5 mb-2.5">
              <TrendingUp className="w-3.5 h-3.5 text-sky-400" />
              Standard Global Purchase Sheets ({fromCode} to {toCode})
            </h4>
            <div className="grid grid-cols-5 gap-2 text-center text-[10px]">
              {commonQuotations.map((v) => (
                <div key={v} className="bg-black/40 p-2 rounded-lg border border-white/5 space-y-1">
                  <div className="font-semibold text-slate-400 font-mono">{fromRateObj.symbol}{v}</div>
                  <div className="font-bold text-slate-200 font-mono">
                    {toRateObj.symbol}{convertCurrency(v, fromRateObj.rate, toRateObj.rate)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Global rates reference table */}
        <div className="md:col-span-5 flex flex-col space-y-3">
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-slate-500">
              <Search className="w-3.5 h-3.5" />
            </span>
            <input
              type="text"
              placeholder="Search countries or codes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-white/5 border border-white/10 text-white placeholder-slate-500 rounded-xl pl-9 pr-3 py-2 focus:outline-none"
            />
          </div>

          <div className="flex-1 rounded-2xl bg-black/40 border border-white/10 overflow-hidden text-xs max-h-[220px] overflow-y-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/[0.03] border-b border-white/5 text-[9px] uppercase tracking-wider text-slate-400">
                  <th className="py-2 px-3">Country</th>
                  <th className="py-2 px-3">Code</th>
                  <th className="py-2 px-3 text-right">Per {fromCode}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredRates.map((rate) => {
                  const ratePerBase = convertCurrency(1, fromRateObj.rate, rate.rate);
                  return (
                    <tr key={rate.code} className="hover:bg-white/[0.01] transition-colors">
                      <td className="py-1.5 px-3 flex items-center gap-1.5 text-slate-300">
                        <span>{rate.flag}</span>
                        <span className="truncate max-w-[100px]">{rate.country}</span>
                      </td>
                      <td className="py-1.5 px-3 font-mono text-slate-400">{rate.code}</td>
                      <td className="py-1.5 px-3 text-right font-mono text-slate-100 font-medium">
                        {rate.symbol}
                        {ratePerBase.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="text-[9px] text-slate-500 flex items-center gap-1 leading-relaxed">
            <Info className="w-3 h-3 text-slate-400 shrink-0" />
            <span>Updates run sequentially once every 24 hours based on live GMT indices.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
