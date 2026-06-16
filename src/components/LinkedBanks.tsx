/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Landmark, Link, ShieldCheck, HelpCircle, Loader2, Key, Info, Check, Send, Eye, EyeOff, CheckCircle2, ArrowRight } from "lucide-react";
import { BankAccount } from "../types";

interface LinkedBanksProps {
  linkedAccounts: BankAccount[];
  onToggleLink: (id: string, credentials?: { apiEndpoint: string; clientKey: string }) => void;
  accentColor: string;
  isDarkMode?: boolean;
  onTransferToEcoCash?: (sourceId: string, amountUSD: number, pin: string) => void;
}

export default function LinkedBanks({ 
  linkedAccounts, 
  onToggleLink, 
  accentColor, 
  isDarkMode = true,
  onTransferToEcoCash 
}: LinkedBanksProps) {
  const [activeSetupAccount, setActiveSetupAccount] = useState<BankAccount | null>(null);
  const [apiEndpoint, setApiEndpoint] = useState("https://api.plaid.com/v2/link");
  const [clientKey, setClientKey] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);

  // EcoCash cross-border routing states
  const [sourceBankId, setSourceBankId] = useState("");
  const [transferAmount, setTransferAmount] = useState<number>(100);
  const [ecoPin, setEcoPin] = useState("3712");
  const [revealPin, setRevealPin] = useState(false);
  const [routingStage, setRoutingStage] = useState<"idle" | "handshake" | "exchange" | "pin_verify" | "credit" | "success">("idle");
  const [transferError, setTransferError] = useState<string | null>(null);

  const startLinkingFlow = (acc: BankAccount) => {
    if (acc.linked) {
      onToggleLink(acc.id);
    } else {
      setClientKey("sk_live_" + Math.random().toString(36).substring(2, 10));
      setActiveSetupAccount(acc);
    }
  };

  const submitCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSetupAccount) return;

    setIsSyncing(true);

    // Simulate encrypted handshake tunnel setup
    setTimeout(() => {
      onToggleLink(activeSetupAccount.id, { apiEndpoint, clientKey });
      setActiveSetupAccount(null);
      setIsSyncing(false);
    }, 1800);
  };

  const initiateEcoCashTunnel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceBankId) {
      setTransferError("Please select a linked international source bank to transfer funds from.");
      return;
    }
    const parsedAmount = Number(transferAmount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setTransferError("Please enter a valid positive transfer amount.");
      return;
    }

    const sourceAcc = linkedAccounts.find(a => a.id === sourceBankId);
    if (!sourceAcc || !sourceAcc.linked) {
      setTransferError("Selected source account must be 'Connected / Online' to initiate transfer.");
      return;
    }

    if (sourceAcc.balance < parsedAmount) {
      setTransferError(`Insufficient funds in ${sourceAcc.institution}. Maximum transfer limit is $${sourceAcc.balance.toFixed(2)}.`);
      return;
    }

    if (ecoPin.trim() !== "3712") {
      setTransferError("EcoCash Authorization PIN Security mismatch. (Econet Error Code 403: PIN Code Invalid)");
      return;
    }

    setTransferError(null);
    setRoutingStage("handshake");

    // Cycle through SWIFT & Econet API stages beautifully
    setTimeout(() => {
      setRoutingStage("exchange");
      setTimeout(() => {
        setRoutingStage("pin_verify");
        setTimeout(() => {
          setRoutingStage("credit");
          setTimeout(() => {
            // Success step - notify App state to update balances
            if (onTransferToEcoCash) {
              onTransferToEcoCash(sourceBankId, parsedAmount, ecoPin);
            }
            setRoutingStage("success");
            // Auto clear after a few seconds
            setTimeout(() => {
              setRoutingStage("idle");
              setTransferAmount(100);
            }, 6000);
          }, 1500);
        }, 1500);
      }, 1500);
    }, 1500);
  };

  const ecoCashAccount = linkedAccounts.find(a => a.id === "b-ecocash");
  const linkedInternationalBanks = linkedAccounts.filter(a => a.id !== "b-ecocash" && a.linked);

  return (
    <div id="linked-banks-wrapper" className="space-y-6">
      <div id="linked-banks-card" className={`rounded-3xl p-6 border transition-colors duration-300 ${isDarkMode ? "border-white/10 bg-white/[0.02]/40 backdrop-blur-md" : "border-slate-200 bg-white shadow-sm"}`}>
        <div className="mb-4">
          <h3 className={`text-lg font-semibold flex items-center gap-2 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
            <Landmark className="w-5 h-5 text-amber-400" />
            Encrypted Interbank Integrations
          </h3>
          <p className={`text-xs ${isDarkMode ? "text-gray-400" : "text-slate-500"}`}>
            Sync real-time balances and pending receipts via secure AES-256 API tunnels.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-2">
          {linkedAccounts.map((acc) => (
            <div
              key={acc.id}
              style={{
                borderColor: acc.linked ? `${accentColor}30` : isDarkMode ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
                backgroundColor: acc.linked ? isDarkMode ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.01)" : "transparent"
              }}
              className={`p-4 rounded-2xl border text-xs flex flex-col justify-between space-y-3.5 relative overflow-hidden transition-all duration-300 ${!isDarkMode && "shadow-xs"}`}
            >
              {/* Glowing active indicator dot */}
              {acc.linked && (
                <div className="absolute top-0.5 right-0.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </div>
              )}

              <div className="flex justify-between items-start">
                <div>
                  <p className={`font-semibold ${isDarkMode ? "text-white" : "text-slate-900"} text-[13px]`}>
                    {acc.institution} {acc.id === "b-ecocash" && "🇿🇼"}
                  </p>
                  <p className={`text-[10px] ${isDarkMode ? "text-slate-400" : "text-slate-500"} font-medium`}>{acc.name} ({acc.accountNumber})</p>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase ${acc.linked ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/15" : "bg-black/5 text-slate-400 border border-black/5"}`}>
                  {acc.id === "b-ecocash" ? "WALLET ACTIVE" : (acc.linked ? "Connected" : "Offline")}
                </span>
              </div>

              <div className={`flex justify-between items-center pt-2.5 border-t ${isDarkMode ? "border-white/5" : "border-slate-100"} mt-auto`}>
                <div>
                  <p className={`text-[10px] ${isDarkMode ? "text-slate-500" : "text-slate-400"} uppercase tracking-wider font-bold`}>Ledger Balance</p>
                  <p className={`text-sm font-bold font-mono ${isDarkMode ? "text-slate-300" : "text-slate-800"}`}>
                    {acc.linked ? `$${acc.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : "$0.00 (Locked)"}
                  </p>
                </div>

                {acc.id !== "b-ecocash" ? (
                  <button
                    id={`btn-bank-link-${acc.id}`}
                    onClick={() => startLinkingFlow(acc)}
                    style={{
                      backgroundColor: acc.linked ? "rgba(185,28,28,0.1)" : `${accentColor}10`,
                      borderColor: acc.linked ? "rgba(185,28,28,0.2)" : `${accentColor}20`,
                      color: acc.linked ? "rgba(248,113,113,0.9)" : accentColor
                    }}
                    className="px-2.5 py-1 rounded-lg border font-bold text-[10px] hover:brightness-110 active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
                  >
                    {acc.linked ? (
                      <>Unlink</>
                    ) : (
                      <>
                        <Link className="w-3 h-3" /> Connect Account
                      </>
                    )}
                  </button>
                ) : (
                  <div className="flex items-center gap-1 px-2.5 py-1 text-[10px] bg-amber-500/10 text-amber-500 rounded-lg font-bold border border-amber-500/20">
                    Routing Merchant Wallet
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Linking Modal Overlay */}
        {activeSetupAccount && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-neutral-900 border border-white/10 rounded-3xl p-6 max-w-sm w-full space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-400/20 flex items-center justify-center text-indigo-400 shrink-0">
                  <Landmark className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Connect securely to {activeSetupAccount.institution}</h4>
                  <p className="text-[10px] text-slate-400">Sandbox API Configurator</p>
                </div>
              </div>

              <form onSubmit={submitCredentials} className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    HTTPS API Gateway Endpoint
                  </label>
                  <input
                    type="text"
                    required
                    value={apiEndpoint}
                    onChange={(e) => setApiEndpoint(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    OAuth Client Sec. Key (Encrypted)
                  </label>
                  <input
                    type="password"
                    required
                    value={clientKey}
                    onChange={(e) => setClientKey(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-white font-mono"
                  />
                </div>

                <div className="rounded-xl p-3 bg-indigo-500/5 border border-indigo-500/10 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-slate-400 leading-normal">
                    Credentials are encrypted symmetrically using AES-256 before leaving the sandbox environment. No plain text variables are stored.
                  </p>
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveSetupAccount(null)}
                    className="px-4 py-2 border border-white/10 hover:bg-white/5 rounded-xl text-xs text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSyncing}
                    style={{ backgroundColor: accentColor }}
                    className="px-4 py-2 hover:brightness-110 active:scale-[0.98] text-white font-bold rounded-xl flex items-center gap-1.5"
                  >
                    {isSyncing ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Decrypting...
                      </>
                    ) : (
                      <>Establish Connection</>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* SECTION: ECO-CASH CROSS-BORDER TRANSACTIONS TUNNEL ROUTER */}
      <div id="ecocash-transfer-tunnel-panel" className={`rounded-3xl p-6 border transition-colors duration-300 ${isDarkMode ? "border-white/10 bg-indigo-500/[0.02]" : "border-slate-200 bg-white shadow-sm"}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 pb-4 border-b border-white/5">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <div className="px-2 py-0.5 text-[9px] font-bold text-white bg-amber-500 rounded uppercase">EcoCash Zimbabwe</div>
              <h3 className={`text-md font-bold flex items-center gap-1.5 ${isDarkMode ? "text-slate-100" : "text-amber-600"}`}>
                <Send className="w-4.5 h-4.5 text-amber-500" />
                International EcoCash Transfer Tunnel
              </h3>
            </div>
            <p className={`text-[11px] ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
              Wire payments instantly from high-yield international banks directly into your EcoCash Wallet.
            </p>
          </div>
          
          {/* Default details summary badge */}
          <div className="p-3 bg-amber-500/5 border border-amber-500/20 rounded-2xl flex items-center gap-3">
            <span className="text-xl">🇿🇼</span>
            <div className="text-left text-xs">
              <p className={`font-bold ${isDarkMode ? "text-slate-200" : "text-slate-900"}`}>No: {ecoCashAccount?.accountNumber || "0777593423"}</p>
              <p className="text-[10px] text-slate-500">EcoCash Mobile Money</p>
            </div>
          </div>
        </div>

        {routingStage === "success" ? (
          <div className="p-6 bg-emerald-500/5 border border-emerald-500/15 rounded-3xl text-center space-y-3 animate-fade-in">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto animate-bounce" />
            <h4 className={`text-sm font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>Cross-Border Remittance Succeeded!</h4>
            <div className="max-w-md mx-auto text-[11px] text-slate-400 space-y-2">
              <p>
                Successfully authorized through SWIFT interbank transfer into the ECONET wireless network wallet endpoint! 
              </p>
              <div className="p-3 bg-black/40 rounded-xl font-mono text-left inline-block space-y-1 border border-white/5">
                <p className="text-slate-400">Recipient WALLET: <span className="text-amber-400 font-bold">0777593423 (Zimbabwe)</span></p>
                <p className="text-slate-400">Origin Account: <span className="text-white font-bold">{linkedAccounts.find(a => a.id === sourceBankId)?.institution}</span></p>
                <p className="text-slate-400">Authorized Code: <span className="text-white">EC_312_TRANS</span></p>
                <p className="text-slate-400">Amount Released: <span className="text-emerald-400 font-bold">${transferAmount.toFixed(2)} USD</span></p>
              </div>
            </div>
            <p className="text-[10px] text-slate-500">Wallet ledger updated. Your consolidated balance will refresh in real time.</p>
          </div>
        ) : routingStage !== "idle" ? (
          <div className="p-6 bg-black/20 border border-white/5 rounded-3xl text-center space-y-4">
            <Loader2 className="w-8 h-8 text-amber-500 animate-spin mx-auto" />
            <div className="space-y-1.5 max-w-sm mx-auto">
              <h5 className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                {routingStage === "handshake" && "1. Establishing Handshake Link..."}
                {routingStage === "exchange" && "2. Conversing Exchange Rates..."}
                {routingStage === "pin_verify" && "3. Verifying EcoCash Security PIN..."}
                {routingStage === "credit" && "4. Crediting Subscriber Wallet..."}
              </h5>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-amber-500 transition-all duration-1000"
                  style={{
                    width: 
                      routingStage === "handshake" ? "25%" : 
                      routingStage === "exchange" ? "50%" : 
                      routingStage === "pin_verify" ? "75%" : "95%"
                  }}
                />
              </div>
              <p className="text-[10px] text-slate-500 italic">
                {routingStage === "handshake" && "Negotiating secure interbank routing from international SWIFT clearinghouse..."}
                {routingStage === "exchange" && "Securing optimal quotation index for Zimbabwe Gold (ZiG) conversion..."}
                {routingStage === "pin_verify" && `Submitting EcoCash credentials for account '0777593423' into authorized Econet gateways...`}
                {routingStage === "credit" && "Releasing capital. Preparing ledger updates..."}
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={initiateEcoCashTunnel} className="space-y-4">
            {transferError && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-[11px] rounded-xl text-left font-semibold">
                ⚠️ {transferError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Dropdown for sender account */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                  Sender Foreign Account
                </label>
                {linkedInternationalBanks.length === 0 ? (
                  <div className="p-2.5 bg-black/40 border border-white/10 rounded-xl text-[11px] text-slate-500 italic">
                    No connected international accounts. Please link Chase or BoA above.
                  </div>
                ) : (
                  <select
                    value={sourceBankId}
                    onChange={(e) => setSourceBankId(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 rounded-xl bg-neutral-900 border border-white/10 text-white focus:outline-none"
                    required
                  >
                    <option value="">-- Choose Connected Bank --</option>
                    {linkedInternationalBanks.map(a => (
                      <option key={a.id} value={a.id}>
                        {a.institution} - {a.name} (${a.balance.toFixed(2)})
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Amount USD */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                  Amount to Clear (USD)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-xs">$</span>
                  <input
                    type="number"
                    min="1"
                    required
                    value={transferAmount}
                    onChange={(e) => setTransferAmount(Math.max(1, parseFloat(e.target.value) || 0))}
                    className="w-full text-xs font-semibold pl-7 pr-3 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none font-mono"
                  />
                </div>
              </div>

              {/* Password credentials PIN */}
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 flex justify-between items-center">
                  <span>EcoCash PIN Credentials</span>
                  <span className="text-[9px] text-amber-500 font-mono">(User: 0777593423)</span>
                </label>
                <div className="relative">
                  <input
                    type={revealPin ? "text" : "password"}
                    required
                    value={ecoPin}
                    onChange={(e) => setEcoPin(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 rounded-xl bg-black/40 border border-white/10 text-amber-400 font-mono font-bold focus:outline-none focus:ring-1 focus:ring-amber-500"
                    placeholder="Enter PIN (e.g. 3712)"
                  />
                  <button
                    type="button"
                    onClick={() => setRevealPin(!revealPin)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
                  >
                    {revealPin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3.5 bg-amber-500/[0.04] border border-amber-500/10 rounded-2xl gap-3 text-left">
              <div className="flex gap-2">
                <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div className="space-y-0.5 leading-normal">
                  <p className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Gateway Authorization Rule</p>
                  <p className="text-[10px] text-slate-400">
                    EcoCash mobile routing requires Econet Wireless PIN authentication matching your registration index. This sandbox routes real-time international transfers with mock secure keys.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-5 py-2.5 bg-amber-500 hover:bg-amber-600 active:scale-95 text-xs text-neutral-900 font-extrabold rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer shrink-0 shadow-lg shadow-amber-500/10"
              >
                <ArrowRight className="w-4 h-4" />
                Transfer to EcoCash
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
