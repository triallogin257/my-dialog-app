/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import { Globe, Facebook, Instagram, Send, Youtube, X, ChevronRight, Share2, Shield, Zap, Sparkles, Copy, Check } from 'lucide-react';

type Screen = 'welcome' | 'featured' | 'description' | 'donate' | 'bkash' | 'nagad' | 'binance' | 'bank';

const BKASH_NUMBER = "01700000000"; // Placeholder number
const NAGAD_NUMBER = "01800000000"; // Placeholder number
const BINANCE_ID = "123456789"; // Placeholder
const BINANCE_USDT_BEP20 = "0x1234...abcd"; // Placeholder
const BINANCE_USDT_TRC20 = "T1234...xyz"; // Placeholder
const TON_ADDRESS = "EQB1...xyz"; // Placeholder
const TON_USDT = "UQ...ton_usdt_placeholder"; // Placeholder

const BANK_NAME = "Dutch-Bangla Bank";
const ACCOUNT_NAME = "ELITE MODS GLOBAL";
const ACCOUNT_NUMBER = "123.456.7890123";
const BRANCH_NAME = "Main Branch, Dhaka";
const ROUTING_NUMBER = "123456789";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  const closeDialog = () => setIsOpen(false);

  const ELITE_LINK = "https://t.me/EliteModsGlobal";

  const apps = [
    { name: 'CapCut Pro', icon: 'https://picsum.photos/seed/capcut/120/120', label: '2025', color: '#00F2FF' },
    { name: 'Remini', icon: 'https://picsum.photos/seed/remini/120/120', color: '#FF3B30' },
    { name: 'Inshot', icon: 'https://picsum.photos/seed/inshot/120/120', color: '#FF2D55' },
    { name: 'TeraBox', icon: 'https://picsum.photos/seed/terabox/120/120', sub: '1024GB', color: '#007AFF' },
    { name: 'Picsart', icon: 'https://picsum.photos/seed/picsart/120/120', color: '#8A2BE2' },
    { name: 'Telegram', icon: 'https://picsum.photos/seed/telegram/120/120', color: '#229ED9' },
    { name: 'Temp Mail', icon: 'https://picsum.photos/seed/tempmail/120/120', color: '#34C759' },
    { name: 'Palyit', icon: 'https://picsum.photos/seed/palyit/120/120', color: '#FF9500' },
    { name: 'Magic', icon: 'https://picsum.photos/seed/magic/120/120', color: '#AF52DE' },
    { name: 'VN', icon: 'https://picsum.photos/seed/vn/120/120', color: '#000000' },
  ];

  const socialIcons = [
    { icon: Facebook, color: 'bg-[#1877F2]' },
    { icon: Instagram, color: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]' },
    { icon: Send, color: 'bg-[#229ED9]' },
    { icon: (props: any) => (
      <svg {...props} viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/>
      </svg>
    ), color: 'bg-[#010101]' },
    { icon: Youtube, color: 'bg-[#FF0000]' },
  ];

  const springConfig = { type: "spring", stiffness: 600, damping: 40, mass: 0.4 };
  const screenVariants = {
    initial: { opacity: 0, scale: 0.98, filter: 'blur(2px)' },
    animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
    exit: { opacity: 0, scale: 1.02, filter: 'blur(2px)' }
  };
  const listContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.05
      }
    }
  };
  const listItem = {
    hidden: { opacity: 0, y: 8, scale: 0.96 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      transition: { type: "spring", stiffness: 500, damping: 35 }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#000] relative overflow-hidden">
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-ios-blue/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-ios-purple/20 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5" />
      </div>

      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="relative z-10 px-8 py-3 ios-gradient rounded-2xl font-bold shadow-lg shadow-ios-blue/20"
      >
        Experience Elite
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-xl"
              onClick={closeDialog}
            />

            <LayoutGroup>
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 40 }}
                transition={springConfig}
                className="relative w-full max-w-[380px] bg-ios-card ios-glass rounded-[42px] overflow-hidden ios-inner-shadow"
              >
                <AnimatePresence mode="wait">
                  {currentScreen === 'welcome' && (
                    <motion.div
                      key="welcome"
                      variants={screenVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                      className="p-5"
                    >
                      {/* Header Section */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <motion.div 
                            layoutId="logo"
                            className="w-10 h-10 bg-white rounded-[14px] flex items-center justify-center shadow-xl border border-white/20 overflow-hidden"
                          >
                            <div className="w-full h-full ios-gradient flex items-center justify-center">
                              <span className="text-white font-black text-xl italic tracking-tighter">EM</span>
                            </div>
                          </motion.div>
                          <div>
                            <motion.h2 layoutId="title" className="text-xl font-bold tracking-tight text-white">Elite Mods</motion.h2>
                            <span className="text-[9px] uppercase tracking-[0.2em] text-ios-blue font-bold">Premium Edition</span>
                          </div>
                        </div>
                        <motion.button 
                          whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setCurrentScreen('featured')}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 rounded-xl border border-white/10 transition-colors text-[10px] font-bold text-ios-blue"
                        >
                          <Sparkles size={14} />
                          More Apps
                        </motion.button>
                      </div>

                      {/* Feature Card */}
                      <motion.div 
                        initial={{ y: 20, opacity: 0, scale: 0.98 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1, ...springConfig }}
                        className="bg-white/[0.03] border border-white/10 rounded-[24px] p-4 mb-4 ios-inner-shadow"
                      >
                        <motion.div 
                          variants={listContainer}
                          initial="hidden"
                          animate="show"
                          className="space-y-3"
                        >
                          {[
                            { icon: Globe, text: "Official Elite Mods Network", color: "text-ios-blue" },
                            { icon: Shield, text: "Premium Features Unlocked", color: "text-ios-purple" },
                            { icon: Zap, text: "Ad-Free Fluid Experience", color: "text-yellow-400" }
                          ].map((item, i) => (
                            <motion.div 
                              key={i} 
                              variants={listItem}
                              className="flex items-center gap-3"
                            >
                              <div className={`w-7 h-7 rounded-full bg-white/5 flex items-center justify-center ${item.color}`}>
                                <item.icon size={14} />
                              </div>
                              <span className="text-[14px] font-medium text-gray-200">{item.text}</span>
                            </motion.div>
                          ))}
                        </motion.div>
                      </motion.div>

                      {/* Control Row */}
                      <div className="flex items-center justify-between mb-4">
                        <button 
                          onClick={() => setCurrentScreen('description')}
                          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-semibold transition-all border border-white/5"
                        >
                          Details <ChevronRight size={14} />
                        </button>
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-medium text-gray-500">Auto-hide</span>
                          <button 
                            onClick={() => setDontShowAgain(!dontShowAgain)}
                            className={`w-10 h-5 rounded-full transition-all relative p-0.5 ${dontShowAgain ? 'bg-ios-blue' : 'bg-white/10'}`}
                          >
                            <motion.div 
                              animate={{ x: dontShowAgain ? 20 : 0 }}
                              className="w-4 h-4 bg-white rounded-full shadow-lg" 
                            />
                          </button>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <button 
                          onClick={closeDialog}
                          className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-[20px] font-bold text-base transition-all border border-white/5"
                        >
                          Later
                        </button>
                        <motion.button 
                          whileHover={{ scale: 1.02, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => window.open(ELITE_LINK, '_blank')}
                          className="flex-1 py-3 ios-gradient rounded-[20px] font-bold text-base shadow-lg shadow-ios-blue/30 hover:shadow-ios-blue/50 transition-all relative overflow-hidden group"
                        >
                          <motion.div 
                            animate={{ x: ['-100%', '200%'] }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                          />
                          <span className="relative z-10 flex items-center justify-center gap-2">
                            Join Elite <Zap size={16} className="fill-current" />
                          </span>
                        </motion.button>
                      </div>
                    </motion.div>
                  )}

                  {currentScreen === 'featured' && (
                    <motion.div
                      key="featured"
                      variants={screenVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                      className="p-5"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold tracking-tight">Featured</h2>
                        <button 
                          onClick={() => setCurrentScreen('welcome')}
                          className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center border border-white/10"
                        >
                          <X size={16} />
                        </button>
                      </div>
                      
                      <motion.div 
                        variants={listContainer}
                        initial="hidden"
                        animate="show"
                        className="space-y-2.5 mb-4 max-h-[260px] overflow-y-auto pr-2 custom-scrollbar"
                      >
                        {apps.map((app, i) => (
                          <motion.div 
                            key={i}
                            variants={listItem}
                            whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.06)' }}
                            className="flex items-center justify-between p-3.5 bg-white/[0.03] border border-white/5 rounded-[20px] transition-all group"
                          >
                            <div className="flex items-center gap-3">
                              <div className="relative w-12 h-12 rounded-[14px] overflow-hidden shadow-lg border border-white/10">
                                <img src={app.icon} alt={app.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                {(app.label || app.sub) && (
                                  <div className="absolute bottom-0 left-0 right-0 py-0.5 text-[7px] font-black text-center uppercase tracking-wider" style={{ backgroundColor: app.color }}>
                                    {app.label || app.sub}
                                  </div>
                                )}
                              </div>
                              <span className="font-bold text-base">{app.name}</span>
                            </div>
                            <button 
                              onClick={() => window.open(ELITE_LINK, '_blank')}
                              className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition-all" 
                              style={{ backgroundColor: app.color, color: '#000' }}
                            >
                              Get
                            </button>
                          </motion.div>
                        ))}
                      </motion.div>

                      <button 
                        onClick={() => setCurrentScreen('welcome')}
                        className="w-full py-3 bg-white/5 rounded-[20px] font-bold border border-white/10 hover:bg-white/10 transition-all text-sm"
                      >
                        Back
                      </button>
                    </motion.div>
                  )}

                  {currentScreen === 'description' && (
                    <motion.div
                      key="description"
                      variants={screenVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                      className="p-5"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold">Intelligence</h2>
                        <Share2 size={18} className="text-ios-blue" />
                      </div>
                      
                      <div className="bg-white/[0.03] border border-white/5 rounded-[24px] p-4 mb-4 max-h-[180px] overflow-y-auto ios-inner-shadow custom-scrollbar">
                        <div className="space-y-4 text-[14px] leading-relaxed text-gray-400">
                          <p className="text-white font-bold flex items-center gap-2">
                            Elite Mods Architecture <Globe size={14} className="text-ios-blue" />
                          </p>
                          <div className="space-y-2">
                            <p>• <span className="text-white">Neural Engine:</span> Pre-enabled subscriptions and in-app purchases across all supported variants.</p>
                            <p>• <span className="text-white">Optimization:</span> Ads-stripped binaries with enhanced custom settings for maximum performance.</p>
                            <p>• <span className="text-white">Variants:</span> Stable, Lite, and Ultra-Optimized builds tailored for every hardware generation.</p>
                            <p>• <span className="text-white">Security:</span> Advanced threat scanning protocols. User discretion is advised for custom builds.</p>
                            <p>• <span className="text-white">Sync:</span> Real-time patch updates and bug fixes delivered via our global CDN.</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <button 
                          onClick={() => setCurrentScreen('donate')}
                          className="w-full py-3 ios-gradient rounded-[20px] font-bold text-base shadow-lg"
                        >
                          Donate
                        </button>
                        
                        <div className="flex justify-center gap-5">
                          {socialIcons.map((Social, i) => (
                            <motion.div 
                              key={i} 
                              whileHover={{ scale: 1.1, y: -4 }}
                              onClick={() => window.open(ELITE_LINK, '_blank')}
                              className={`w-10 h-10 rounded-xl flex items-center justify-center ${Social.color} shadow-xl cursor-pointer`}
                            >
                              <Social.icon size={18} className="text-white" />
                            </motion.div>
                          ))}
                        </div>

                        <button 
                          onClick={() => setCurrentScreen('welcome')}
                          className="w-full py-3 bg-white/5 rounded-[20px] font-bold border border-white/10 text-sm"
                        >
                          Back
                        </button>
                      </div>
                    </motion.div>
                  )}
                  {currentScreen === 'donate' && (
                    <motion.div
                      key="donate"
                      variants={screenVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                      className="p-5"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold">Support Us</h2>
                        <Sparkles size={18} className="text-yellow-400" />
                      </div>
                      
                      <div className="bg-white/[0.03] border border-white/5 rounded-[24px] p-5 mb-6 ios-inner-shadow text-center">
                        <div className="w-16 h-16 bg-ios-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Zap size={32} className="text-ios-blue" />
                        </div>
                        <h3 className="text-lg font-bold mb-2">Fuel the Innovation</h3>
                        <p className="text-sm text-gray-400 leading-relaxed mb-4">
                          Your support helps us maintain our servers and continue developing premium mods for the community.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-3">
                          {['bKash', 'Nagad', 'Binance', 'Bank'].map((method) => (
                            <button 
                              key={method}
                              onClick={() => {
                                if (method === 'bKash') setCurrentScreen('bkash');
                                else if (method === 'Nagad') setCurrentScreen('nagad');
                                else if (method === 'Binance') setCurrentScreen('binance');
                                else if (method === 'Bank') setCurrentScreen('bank');
                                else window.open(ELITE_LINK, '_blank');
                              }}
                              className="py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all"
                            >
                              {method}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button 
                        onClick={() => setCurrentScreen('description')}
                        className="w-full py-3 bg-white/5 rounded-[20px] font-bold border border-white/10 text-sm"
                      >
                        Back
                      </button>
                    </motion.div>
                  )}
                  {currentScreen === 'bkash' && (
                    <motion.div
                      key="bkash"
                      variants={screenVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                      className="p-5 text-center"
                    >
                      <div className="flex justify-center mb-4">
                        <div className="w-20 h-20 rounded-full bg-[#E2136E] flex items-center justify-center shadow-lg border-2 border-white/20 overflow-hidden">
                          <img src="https://picsum.photos/seed/bkash/200/200" alt="bKash" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                      </div>
                      <h2 className="text-xl font-bold text-[#E2136E] mb-6">bKash Personal</h2>
                      
                      <div className="text-left mb-4">
                        <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Only Send Money</span>
                      </div>

                      <div className="relative bg-white/5 border-2 border-[#E2136E]/30 rounded-2xl p-4 mb-8 flex items-center justify-between group hover:border-[#E2136E]/60 transition-all">
                        <span className="text-lg font-mono font-bold tracking-wider text-white">{BKASH_NUMBER}</span>
                        <button 
                          onClick={() => copyToClipboard(BKASH_NUMBER, 'bkash')}
                          className="p-2 bg-[#E2136E]/10 hover:bg-[#E2136E]/20 rounded-lg transition-all text-[#E2136E]"
                        >
                          {copiedKey === 'bkash' ? <Check size={18} /> : <Copy size={18} />}
                        </button>
                      </div>

                      <p className="text-ios-blue font-bold italic tracking-widest mb-8">THANK YOU</p>

                      <button 
                        onClick={() => setCurrentScreen('donate')}
                        className="w-full py-3 bg-white/5 rounded-[20px] font-bold border border-white/10 text-sm"
                      >
                        Back
                      </button>
                    </motion.div>
                  )}

                  {currentScreen === 'nagad' && (
                    <motion.div
                      key="nagad"
                      variants={screenVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                      className="p-5 text-center"
                    >
                      <div className="flex justify-center mb-4">
                        <div className="w-20 h-20 rounded-full bg-[#F7941D] flex items-center justify-center shadow-lg border-2 border-white/20 overflow-hidden">
                          <img src="https://picsum.photos/seed/nagad/200/200" alt="Nagad" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                      </div>
                      <h2 className="text-xl font-bold text-[#F7941D] mb-6">Nagad Personal</h2>
                      
                      <div className="text-left mb-4">
                        <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Only Send Money</span>
                      </div>

                      <div className="relative bg-white/5 border-2 border-[#F7941D]/30 rounded-2xl p-4 mb-8 flex items-center justify-between group hover:border-[#F7941D]/60 transition-all">
                        <span className="text-lg font-mono font-bold tracking-wider text-white">{NAGAD_NUMBER}</span>
                        <button 
                          onClick={() => copyToClipboard(NAGAD_NUMBER, 'nagad')}
                          className="p-2 bg-[#F7941D]/10 hover:bg-[#F7941D]/20 rounded-lg transition-all text-[#F7941D]"
                        >
                          {copiedKey === 'nagad' ? <Check size={18} /> : <Copy size={18} />}
                        </button>
                      </div>

                      <p className="text-ios-blue font-bold italic tracking-widest mb-8">THANK YOU</p>

                      <button 
                        onClick={() => setCurrentScreen('donate')}
                        className="w-full py-3 bg-white/5 rounded-[20px] font-bold border border-white/10 text-sm"
                      >
                        Back
                      </button>
                    </motion.div>
                  )}
                  {currentScreen === 'binance' && (
                    <motion.div
                      key="binance"
                      variants={screenVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                      className="p-5 text-center"
                    >
                      <div className="flex justify-center mb-4">
                        <div className="w-20 h-20 rounded-full bg-[#F3BA2F] flex items-center justify-center shadow-lg border-2 border-white/20 overflow-hidden">
                          <img src="https://picsum.photos/seed/binance/200/200" alt="Binance" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                      </div>
                      <h2 className="text-xl font-bold text-[#F3BA2F] mb-6">Binance / Crypto</h2>
                      
                      <div className="space-y-4 mb-6 max-h-[280px] overflow-y-auto pr-2 custom-scrollbar">
                        {/* Binance ID */}
                        <div className="space-y-1.5">
                          <div className="text-left">
                            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Binance ID</span>
                          </div>
                          <div className="relative bg-white/5 border-2 border-[#F3BA2F]/30 rounded-2xl p-3 flex items-center justify-between group hover:border-[#F3BA2F]/60 transition-all">
                            <span className="text-sm font-mono font-bold tracking-wider text-white truncate mr-2">{BINANCE_ID}</span>
                            <button 
                              onClick={() => copyToClipboard(BINANCE_ID, 'binance_id')}
                              className="p-1.5 bg-[#F3BA2F]/10 hover:bg-[#F3BA2F]/20 rounded-lg transition-all text-[#F3BA2F]"
                            >
                              {copiedKey === 'binance_id' ? <Check size={16} /> : <Copy size={16} />}
                            </button>
                          </div>
                        </div>

                        {/* USDT BEP20 Address */}
                        <div className="space-y-1.5">
                          <div className="text-left">
                            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">USDT (BEP20)</span>
                          </div>
                          <div className="relative bg-white/5 border-2 border-[#F3BA2F]/30 rounded-2xl p-3 flex items-center justify-between group hover:border-[#F3BA2F]/60 transition-all">
                            <span className="text-sm font-mono font-bold tracking-wider text-white truncate mr-2">{BINANCE_USDT_BEP20}</span>
                            <button 
                              onClick={() => copyToClipboard(BINANCE_USDT_BEP20, 'binance_bep20')}
                              className="p-1.5 bg-[#F3BA2F]/10 hover:bg-[#F3BA2F]/20 rounded-lg transition-all text-[#F3BA2F]"
                            >
                              {copiedKey === 'binance_bep20' ? <Check size={16} /> : <Copy size={16} />}
                            </button>
                          </div>
                        </div>

                        {/* USDT TRC20 Address */}
                        <div className="space-y-1.5">
                          <div className="text-left">
                            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">USDT (TRC20)</span>
                          </div>
                          <div className="relative bg-white/5 border-2 border-[#F3BA2F]/30 rounded-2xl p-3 flex items-center justify-between group hover:border-[#F3BA2F]/60 transition-all">
                            <span className="text-sm font-mono font-bold tracking-wider text-white truncate mr-2">{BINANCE_USDT_TRC20}</span>
                            <button 
                              onClick={() => copyToClipboard(BINANCE_USDT_TRC20, 'binance_trc20')}
                              className="p-1.5 bg-[#F3BA2F]/10 hover:bg-[#F3BA2F]/20 rounded-lg transition-all text-[#F3BA2F]"
                            >
                              {copiedKey === 'binance_trc20' ? <Check size={16} /> : <Copy size={16} />}
                            </button>
                          </div>
                        </div>

                        {/* TON Address */}
                        <div className="space-y-1.5">
                          <div className="text-left">
                            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">TON Address</span>
                          </div>
                          <div className="relative bg-white/5 border-2 border-[#F3BA2F]/30 rounded-2xl p-3 flex items-center justify-between group hover:border-[#F3BA2F]/60 transition-all">
                            <span className="text-sm font-mono font-bold tracking-wider text-white truncate mr-2">{TON_ADDRESS}</span>
                            <button 
                              onClick={() => copyToClipboard(TON_ADDRESS, 'binance_ton')}
                              className="p-1.5 bg-[#F3BA2F]/10 hover:bg-[#F3BA2F]/20 rounded-lg transition-all text-[#F3BA2F]"
                            >
                              {copiedKey === 'binance_ton' ? <Check size={16} /> : <Copy size={16} />}
                            </button>
                          </div>
                        </div>

                        {/* TON USDT Address */}
                        <div className="space-y-1.5">
                          <div className="text-left">
                            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">TON USDT</span>
                          </div>
                          <div className="relative bg-white/5 border-2 border-[#F3BA2F]/30 rounded-2xl p-3 flex items-center justify-between group hover:border-[#F3BA2F]/60 transition-all">
                            <span className="text-sm font-mono font-bold tracking-wider text-white truncate mr-2">{TON_USDT}</span>
                            <button 
                              onClick={() => copyToClipboard(TON_USDT, 'binance_ton_usdt')}
                              className="p-1.5 bg-[#F3BA2F]/10 hover:bg-[#F3BA2F]/20 rounded-lg transition-all text-[#F3BA2F]"
                            >
                              {copiedKey === 'binance_ton_usdt' ? <Check size={16} /> : <Copy size={16} />}
                            </button>
                          </div>
                        </div>
                      </div>

                      <p className="text-ios-blue font-bold italic tracking-widest mb-6">THANK YOU</p>

                      <button 
                        onClick={() => setCurrentScreen('donate')}
                        className="w-full py-3 bg-white/5 rounded-[20px] font-bold border border-white/10 text-sm"
                      >
                        Back
                      </button>
                    </motion.div>
                  )}
                  {currentScreen === 'bank' && (
                    <motion.div
                      key="bank"
                      variants={screenVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                      className="p-5 text-center"
                    >
                      <div className="flex justify-center mb-4">
                        <div className="w-20 h-20 rounded-full bg-ios-blue flex items-center justify-center shadow-lg border-2 border-white/20 overflow-hidden">
                          <Globe size={40} className="text-white" />
                        </div>
                      </div>
                      <h2 className="text-xl font-bold text-ios-blue mb-6">Bank Transfer</h2>
                      
                      <div className="space-y-3 mb-8 text-left">
                        {/* Bank Name */}
                        <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                          <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Bank Name</p>
                          <p className="text-sm font-bold text-white">{BANK_NAME}</p>
                        </div>

                        {/* Account Name */}
                        <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                          <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Account Name</p>
                          <p className="text-sm font-bold text-white">{ACCOUNT_NAME}</p>
                        </div>

                        {/* Account Number */}
                        <div className="relative bg-white/5 border-2 border-ios-blue/30 rounded-xl p-3 flex items-center justify-between group hover:border-ios-blue/60 transition-all">
                          <div>
                            <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Account Number</p>
                            <p className="text-sm font-mono font-bold text-white">{ACCOUNT_NUMBER}</p>
                          </div>
                          <button 
                            onClick={() => copyToClipboard(ACCOUNT_NUMBER, 'bank_account')}
                            className="p-2 bg-ios-blue/10 hover:bg-ios-blue/20 rounded-lg transition-all text-ios-blue"
                          >
                            {copiedKey === 'bank_account' ? <Check size={16} /> : <Copy size={16} />}
                          </button>
                        </div>

                        {/* Branch & Routing */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                            <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Branch</p>
                            <p className="text-[11px] font-bold text-white truncate">{BRANCH_NAME}</p>
                          </div>
                          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                            <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Routing</p>
                            <p className="text-[11px] font-bold text-white">{ROUTING_NUMBER}</p>
                          </div>
                        </div>
                      </div>

                      <p className="text-ios-blue font-bold italic tracking-widest mb-6">THANK YOU</p>

                      <button 
                        onClick={() => setCurrentScreen('donate')}
                        className="w-full py-3 bg-white/5 rounded-[20px] font-bold border border-white/10 text-sm"
                      >
                        Back
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </LayoutGroup>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
