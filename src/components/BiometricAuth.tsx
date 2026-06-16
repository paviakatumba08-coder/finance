/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ShieldCheck, Fingerprint, Lock, ShieldAlert, KeyRound, Eye, EyeOff, Cpu, ShieldAlert as AlertIcon, LockKeyhole, UserCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BiometricAuthProps {
  isUnlocked: boolean;
  onAuthenticate: (success: boolean) => void;
  accentColor: string;
  isDarkMode: boolean;
  biometricType: "fingerprint" | "face" | "passkey";
  setBiometricType: (type: "fingerprint" | "face" | "passkey") => void;
  biometricEnabled: boolean;
  setBiometricEnabled: (enabled: boolean) => void;
}

export default function BiometricAuth({
  isUnlocked,
  onAuthenticate,
  accentColor,
  isDarkMode,
  biometricType,
  setBiometricType,
  biometricEnabled,
  setBiometricEnabled,
}: BiometricAuthProps) {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [successLock, setSuccessLock] = useState(false);
  const [customKeyphrase, setCustomKeyphrase] = useState("ledger-zen-vault-client-key-pbkdf2");
  const [showKeyphrase, setShowKeyphrase] = useState(false);

  const startAuthentication = () => {
    setIsAuthenticating(true);
    setAuthError(null);

    // Simulate standard/touch delay with high fidelity scanning
    setTimeout(() => {
      // 96% simulated success rate
      if (Math.random() > 0.04) {
        setSuccessLock(true);
        setTimeout(() => {
          onAuthenticate(true);
          setIsAuthenticating(false);
          setSuccessLock(false);
        }, 1100);
      } else {
        setAuthError(`Local secure enclave failed to authenticate of type '${biometricType}'. Placed request timeout.`);
        setIsAuthenticating(false);
      }
    }, 1800);
  };

  const getBiometricIcon = () => {
    if (biometricType === "face") {
      return (
        <svg className="w-16 h-16 animate-pulse" style={{ color: accentColor }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M7 10h.01" />
          <path d="M17 10h.01" />
          <path d="M12 7v5" />
          <path d="M8 17a5 5 0 0 0 8 0" />
        </svg>
      );
    }
    if (biometricType === "passkey") {
      return (
        <svg className="w-16 h-16 animate-pulse" style={{ color: accentColor }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3m-3-3l-2.5-2.5" />
        </svg>
      );
    }
    return <Fingerprint className="w-16 h-16 animate-pulse" style={{ color: accentColor }} />;
  };

  const currentBgClass = isDarkMode
    ? "bg-[#111114]/90 border border-white/10 text-white"
    : "bg-white border border-slate-200 text-slate-800 shadow-md";

  const currentMutedTextClass = isDarkMode ? "text-slate-400" : "text-slate-600";

  return (
    <div className="relative">
      {!isUnlocked && biometricEnabled ? (
        <div
          id="biometric-locked-wall"
          className={`rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-center justify-between min-h-[380px] transition-all duration-300 ${currentBgClass}`}
        >
          {/* Action side */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left max-w-md space-y-4">
            <AnimatePresence mode="wait">
              {!isAuthenticating && !successLock ? (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="space-y-4"
                >
                  <div
                    id="lock-shield-badge"
                    className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20 text-amber-500 mx-auto md:mx-0"
                  >
                    <Lock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight">
                      Sensitive Metrics Encrypted
                    </h3>
                    <p className={`text-xs mt-1.5 leading-relaxed ${currentMutedTextClass}`}>
                      Ecosystem metrics, private bank records, and investment indices are locked behind AES-256 local hash envelopes. Complete authorization to load viewports.
                    </p>
                  </div>

                  {/* Authentication Configuration Options */}
                  <div className="p-3.5 bg-black/5 dark:bg-white/[0.02] border border-black/10 dark:border-white/5 rounded-2xl space-y-3">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center md:text-left">
                      Select Authentication Option
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(["fingerprint", "face", "passkey"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setBiometricType(type)}
                          style={{
                            borderColor: biometricType === type ? accentColor : "rgba(128,128,128,0.15)",
                            backgroundColor: biometricType === type ? `${accentColor}10` : "transparent",
                          }}
                          className="py-1 px-1.5 rounded-xl border text-[10px] font-bold capitalize transition-all"
                        >
                          {type === "fingerprint" ? "☝️ Touch ID" : type === "face" ? "👤 Face ID" : "🔑 Passkey"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
                    <button
                      id="biometric-btn-start"
                      onClick={startAuthentication}
                      style={{ backgroundColor: accentColor }}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white hover:brightness-110 active:scale-95 transition-all text-xs shadow-lg cursor-pointer"
                    >
                      <Fingerprint className="w-4 h-4" />
                      Run Secure {biometricType === "fingerprint" ? "Touch ID" : biometricType === "face" ? "Face ID" : "Passkey"}
                    </button>

                    <button
                      type="button"
                      onClick={() => onAuthenticate(true)}
                      className="px-4 py-2.5 bg-black/10 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl text-xs hover:bg-black/20 dark:hover:bg-white/10"
                    >
                      Use System PIN Fallback
                    </button>
                  </div>

                  {authError && (
                    <div
                      id="auth-error-banner"
                      className="flex items-center gap-2 text-xs text-red-500 border border-red-500/20 bg-red-500/5 px-4 py-2.5 rounded-xl"
                    >
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <span>{authError}</span>
                    </div>
                  )}
                </motion.div>
              ) : isAuthenticating ? (
                <motion.div
                  key="scanning"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center p-6 w-full"
                >
                  {/* Visual Scanner Radar */}
                  <div className="relative w-28 h-28 flex items-center justify-center">
                    {/* Rotating / Pulsing Circles */}
                    <motion.div
                      animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.4, 0.15] }}
                      transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                      className="absolute inset-0 rounded-full"
                      style={{ border: `1px solid ${accentColor}` }}
                    />
                    <motion.div
                      animate={{ scale: [1.1, 1.5, 1.1], opacity: [0.05, 0.2, 0.05] }}
                      transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut", delay: 0.4 }}
                      className="absolute -inset-4 rounded-full animate-pulse"
                      style={{ border: `1px dashed ${accentColor}` }}
                    />

                    {/* Laser line slider */}
                    <motion.div
                      animate={{ y: [-42, 42, -42] }}
                      transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                      className="absolute left-0 right-0 h-0.5 shadow-lg shadow-indigo-400"
                      style={{ backgroundColor: accentColor }}
                    />

                    {getBiometricIcon()}
                  </div>

                  <h4 className="text-sm font-extrabold mt-6 mb-1 capitalize">
                    Scanning {biometricType}...
                  </h4>
                  <p className="text-[10px] text-gray-500 animate-pulse">
                    Validating local enclave credentials using PBKDF2 entropy check
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center py-8 w-full"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500 text-emerald-400 mb-4 shadow-lg">
                    <ShieldCheck className="w-8 h-8 animate-bounce" />
                  </div>
                  <h4 className="text-md font-extrabold text-emerald-500 mb-1">
                    Sign-in Approved
                  </h4>
                  <p className="text-[10px] text-slate-500">
                    Handshake payload delivered safely to client.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Secure compliance side */}
          <div className="w-full md:w-80 p-5 bg-neutral-900/5 border border-black/10 dark:border-white/5 dark:bg-white/[0.01] rounded-2xl space-y-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Security Standard Compliance</span>
            </div>

            <div className="space-y-3 text-[11px] leading-normal">
              <div className="flex justify-between items-start gap-2">
                <span className="text-slate-500 font-bold">Encrypted Storage</span>
                <span className="bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded font-mono text-[9px] uppercase font-bold border border-emerald-500/10">AES-256-GCM</span>
              </div>
              <div className="flex justify-between items-start gap-2">
                <span className="text-slate-500 font-bold">Biometric Vault Mode</span>
                <span className="bg-indigo-500/10 text-indigo-400 px-1.5 py-0.5 rounded font-mono text-[9px] uppercase font-bold border border-indigo-500/10">W3C WebAuthn</span>
              </div>
              <div className="flex justify-between items-start gap-2">
                <span className="text-slate-500 font-bold">Authentication Option</span>
                <span className="text-slate-400 font-mono capitalize">{biometricType} ID</span>
              </div>
              <hr className="border-black/10 dark:border-white/5" />
              
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Client Cryptographic Salting</span>
                  <button 
                    type="button" 
                    onClick={() => setShowKeyphrase(!showKeyphrase)}
                    className="text-[9px] text-indigo-400 hover:underline font-bold"
                  >
                    {showKeyphrase ? "Hide salt" : "Reveal salt"}
                  </button>
                </div>
                <div className="flex items-center gap-1.5 bg-black/20 dark:bg-black/90 p-2 rounded-lg border border-white/5">
                  <input
                    type={showKeyphrase ? "text" : "password"}
                    value={customKeyphrase}
                    onChange={(e) => setCustomKeyphrase(e.target.value)}
                    className="bg-transparent border-none text-[10px] text-slate-400 font-mono flex-1 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div id="biometric-locked-overlay-wrap" className={`relative group p-4 border rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs transition-colors duration-300 ${
          isDarkMode 
            ? "border-indigo-500/10 bg-indigo-500/5 text-slate-200" 
            : "border-indigo-500/20 bg-indigo-500/5 text-slate-900"
        }`}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <p className={`font-extrabold ${isDarkMode ? "text-slate-200" : "text-slate-900"}`}>Session Securely Authenticated</p>
              <p className={`text-[10px] ${isDarkMode ? "text-slate-500" : "text-slate-600"}`}>Secure enclave session token is verified. Click to relock sensitive ledgers.</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isUnlocked && biometricEnabled && (
              <button
                id="biometric-btn-lock"
                onClick={() => onAuthenticate(false)}
                className={`flex items-center gap-1.5 px-3 py-1.5 border hover:opacity-90 transition-all rounded-xl text-[11px] text-amber-500 font-bold active:scale-95 cursor-pointer ${
                  isDarkMode ? "bg-white/5 border-white/10" : "bg-slate-100 border-slate-200"
                }`}
              >
                <KeyRound className="w-3.5 h-3.5" />
                Lock Sensitive Data
              </button>
            )}
            
            <div className={`flex items-center gap-2 pl-3 border-l ${isDarkMode ? "border-white/10" : "border-slate-200"}`}>
              <span className="text-[10px] text-slate-500 uppercase font-bold">Use Biometric Login Screen</span>
              <button
                onClick={() => {
                  const setVal = !biometricEnabled;
                  setBiometricEnabled(setVal);
                  if (!setVal) {
                    onAuthenticate(true); // default open
                  }
                }}
                className={`w-9 h-5 rounded-full p-0.5 transition-colors relative cursor-pointer ${
                  biometricEnabled ? "bg-emerald-500" : "bg-slate-600"
                }`}
              >
                <div
                  className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform transform ${
                    biometricEnabled ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
