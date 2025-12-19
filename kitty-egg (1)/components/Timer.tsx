
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Pause, RotateCcw, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type EggType = 'soft' | 'medium' | 'hard' | 'custom';

const PRESETS: { label: string; minutes: number; type: EggType; icon: string }[] = [
  { label: 'Soft', minutes: 6, type: 'soft', icon: '🥚' },
  { label: 'Medium', minutes: 9, type: 'medium', icon: '🍳' },
  { label: 'Hard', minutes: 12, type: 'hard', icon: '💎' },
];

const OpenEggCharacter: React.FC<{ type: EggType; isBoiling: boolean; isCracked?: boolean }> = ({ type, isBoiling, isCracked }) => {
  const [isHovered, setIsHovered] = useState(false);

  const floatAnim = {
    y: isBoiling ? [0, -12, 0] : [0, -6, 0],
    rotate: isBoiling ? [-2.5, 2.5, -2.5] : [0, 1.5, 0],
    transition: { duration: isBoiling ? 0.45 : 4, repeat: Infinity, ease: "easeInOut" }
  };

  const getYolkColor = () => {
    if (type === 'soft') return '#FFC107'; 
    if (type === 'medium') return '#FF8F00';
    return '#FFF176';
  };

  const earWiggleLeft = {
    hover: {
      rotate: [0, -10, 8, -10, 0],
      transition: { duration: 0.35, repeat: Infinity, ease: "easeInOut" }
    }
  };

  const earWiggleRight = {
    hover: {
      rotate: [0, 10, -8, 10, 0],
      transition: { duration: 0.35, repeat: Infinity, ease: "easeInOut" }
    }
  };

  return (
    <motion.svg 
      animate={floatAnim} 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      width="180" 
      height="180" 
      className="sm:w-[220px] sm:h-[220px] cursor-pointer drop-shadow-2xl overflow-visible"
      viewBox="0 0 160 160" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Cat Ears */}
      <motion.g 
        variants={earWiggleLeft} 
        animate={isHovered ? "hover" : "initial"}
        style={{ originX: "35px", originY: "25px" }}
      >
        <path d="M50 25L35 5L25 35" className="fill-yellow-400 dark:fill-orange-600 transition-colors duration-500" />
      </motion.g>
      <motion.g 
        variants={earWiggleRight} 
        animate={isHovered ? "hover" : "initial"}
        style={{ originX: "125px", originY: "25px" }}
      >
        <path d="M110 25L125 5L135 35" className="fill-yellow-400 dark:fill-orange-600 transition-colors duration-500" />
      </motion.g>

      <AnimatePresence mode="wait">
        {isCracked ? (
          <motion.g key="cracked" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Shell Fragments Flying Out */}
            {[...Array(6)].map((_, i) => (
              <motion.path
                key={i}
                initial={{ x: 80, y: 80, scale: 0, rotate: 0 }}
                animate={{ 
                  x: 80 + (Math.random() - 0.5) * 200, 
                  y: 80 + (Math.random() - 0.5) * 200, 
                  scale: [0, 1, 0.5],
                  rotate: Math.random() * 360 
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                d="M-5 -5 L5 0 L0 5 Z"
                fill="white"
                className="dark:fill-zinc-200"
              />
            ))}

            {/* Yolk in middle - emerges first */}
            <motion.circle 
              initial={{ scale: 0 }} 
              animate={{ scale: 1 }} 
              transition={{ delay: 0.1, type: "spring", damping: 12 }}
              cx="80" cy="90" r="32" fill={getYolkColor()} 
            />
            
            {/* Cute Face on Yolk */}
            <motion.g 
              initial={{ opacity: 0, y: 5 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.4 }}
            >
              <circle cx="68" cy="85" r="3" fill="#3E2723" />
              <circle cx="92" cy="85" r="3" fill="#3E2723" />
              <path d="M76 92C78 94 82 94 84 92" stroke="#3E2723" strokeWidth="2" strokeLinecap="round" />
            </motion.g>

            {/* Left Half of Shell */}
            <motion.path 
              initial={{ x: 0, rotate: 0 }} 
              animate={{ x: -45, y: 15, rotate: -35 }}
              transition={{ type: "spring", damping: 10 }}
              d="M80 10C41.34 10 10 40 10 80C10 120 41.34 150 80 150L80 80L85 70L80 60L85 50L80 40L85 30L80 10Z" 
              fill="white" className="dark:fill-zinc-100" 
            />
            {/* Right Half of Shell */}
            <motion.path 
              initial={{ x: 0, rotate: 0 }} 
              animate={{ x: 45, y: 15, rotate: 35 }}
              transition={{ type: "spring", damping: 10 }}
              d="M80 10C118.66 10 150 40 150 80C150 120 118.66 150 80 150L80 80L85 70L80 60L85 50L80 40L85 30L80 10Z" 
              fill="white" className="dark:fill-zinc-100" 
            />
          </motion.g>
        ) : (
          <motion.g key="whole">
            <path d="M150 80C150 120 118.66 150 80 150C41.3401 150 10 120 10 80C10 40 41.3401 10 80 10C118.66 10 150 40 150 80Z" fill="white" className="dark:fill-zinc-100 transition-colors duration-500" />
            <path d="M148 80C148 118 117 148 80 148C43 148 12 118 12 80C12 42 43 12 80 12C117 12 148 42 148 80Z" stroke="#F0F0F0" strokeWidth="2" className="dark:stroke-zinc-300" />
            
            <motion.g animate={isBoiling ? { scale: [1, 1.05, 1], rotate: [0, 0.5, -0.5, 0] } : {}} transition={{ duration: 0.6, repeat: Infinity }}>
              <path 
                 d="M115 80C115 99.33 99.33 115 80 115C60.67 115 45 99.33 45 80C45 60.67 60.67 45 80 45C99.33 45 115 60.67 115 80Z" 
                 fill={getYolkColor()} 
              />
              <circle cx="68" cy="78" r="3.5" fill="#3E2723" />
              <circle cx="92" cy="78" r="3.5" fill="#3E2723" />
              <path d="M76 86C77.5 88 79.5 88 81 86C82.5 88 84.5 88 86 86" stroke="#3E2723" strokeWidth="2" strokeLinecap="round" />
              <circle cx="58" cy="88" r="6" fill="#FF7043" fillOpacity="0.4" />
              <circle cx="102" cy="88" r="6" fill="#FF7043" fillOpacity="0.4" />
            </motion.g>
          </motion.g>
        )}
      </AnimatePresence>
    </motion.svg>
  );
};

const Timer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(6 * 60);
  const [currentType, setCurrentType] = useState<EggType>('soft');
  const [isActive, setIsActive] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showPaw, setShowPaw] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const tick = useCallback(() => {
    if (timeLeft > 0) {
      setTimeLeft(prev => prev - 1);
    } else {
      setIsActive(false);
      setFinished(true);
      playFinishedSound();
    }
  }, [timeLeft]);

  useEffect(() => {
    let interval: number | undefined;
    if (isActive && timeLeft > 0) {
      interval = window.setInterval(tick, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, tick]);

  const playEffectSound = (type: 'start' | 'pause' | 'reset') => {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'start') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.15);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'pause') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.1, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'reset') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.25);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  };

  const playFinishedSound = () => {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const now = ctx.currentTime;
    
    // Tiny crackle sound
    const crack = (time: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(2000, time);
      gain.gain.setValueAtTime(0.1, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.05);
    };

    // Cute "Meow" tones
    const meow = (time: number, freq: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.6, time + 0.2);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.1, time + 0.5);
      
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.25, time + 0.1);
      gain.gain.linearRampToValueAtTime(0, time + 0.5);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.5);
    };

    crack(now);
    meow(now + 0.1, 550);
    meow(now + 0.7, 650);
  };

  const handleStart = () => {
    if (timeLeft <= 0) return;
    playEffectSound('start');
    setShowPaw(true);
    setTimeout(() => {
      setShowPaw(false);
      setIsActive(true);
      setIsEditing(false);
    }, 450);
  };
  
  const handlePause = () => {
    playEffectSound('pause');
    setIsActive(false);
  };

  const handleReset = () => {
    playEffectSound('reset');
    setIsActive(false);
    setFinished(false);
    setIsEditing(false);
    const preset = PRESETS.find(p => p.type === currentType);
    if (preset) setTimeLeft(preset.minutes * 60);
    else setTimeLeft(6 * 60);
  };

  const applyPreset = (preset: typeof PRESETS[0]) => {
    playEffectSound('reset'); 
    setIsActive(false);
    setFinished(false);
    setIsEditing(false);
    setCurrentType(preset.type);
    setTimeLeft(preset.minutes * 60);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleTimeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputRef.current) {
      const val = inputRef.current.value;
      const parts = val.split(':');
      let totalSeconds = 0;
      if (parts.length === 2) {
        totalSeconds = (parseInt(parts[0]) || 0) * 60 + (parseInt(parts[1]) || 0);
      } else {
        totalSeconds = (parseInt(parts[0]) || 0) * 60;
      }
      if (totalSeconds > 0) {
        setTimeLeft(totalSeconds);
        setCurrentType('custom');
      }
      setIsEditing(false);
    }
  };

  return (
    <div className="flex flex-col items-center max-w-lg w-full h-full justify-center">
      {/* Status Pill */}
      <div className="mb-2 sm:mb-4">
        <motion.div 
          animate={isActive ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={`px-6 py-1.5 rounded-full shadow-lg border-2 font-black text-[10px] sm:text-xs uppercase tracking-[0.3em] flex items-center gap-2 transition-colors duration-500 ${
            isActive 
              ? 'bg-yellow-400 border-yellow-200 text-white dark:bg-orange-600 dark:border-orange-500' 
              : 'bg-white border-yellow-100 text-yellow-600 dark:bg-zinc-900 dark:border-zinc-800 dark:text-orange-500'
          }`}
        >
          <Sparkles size={12} /> {isActive ? 'In Progress' : finished ? 'Yum!' : isEditing ? 'Set Time' : 'Ready'}
        </motion.div>
      </div>

      {/* Main Visual */}
      <div className="relative mb-4 sm:mb-6 flex flex-col items-center">
         {isActive && (
           <div className="absolute top-[-30px] left-1/2 -translate-x-1/2 flex gap-4">
             {[1, 2, 3].map(i => (
               <motion.div
                 key={i}
                 animate={{ y: [0, -60], opacity: [0, 0.3, 0], scale: [0.5, 2] }}
                 transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                 className="w-6 h-6 bg-white/40 dark:bg-orange-400/10 rounded-full blur-xl"
               />
             ))}
           </div>
         )}

         <AnimatePresence mode="wait">
            {finished ? (
              <motion.div 
                key="win" 
                initial={{ opacity: 1 }} 
                animate={{ opacity: 1 }} 
                className="flex flex-col items-center"
              >
                <OpenEggCharacter type={currentType} isBoiling={false} isCracked={true} />
                
                {/* Delayed appearance of the text/button for cracking impact */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col items-center"
                >
                  <h2 className="mt-4 text-3xl sm:text-4xl font-black text-yellow-500 dark:text-orange-500 drop-shadow-sm">MEOW-ISHII!</h2>
                  <button 
                    onClick={handleReset} 
                    className="mt-4 px-10 py-3 bg-yellow-400 dark:bg-orange-600 text-white font-black rounded-full shadow-2xl active:scale-95 transition-all hover:scale-105"
                  >
                    COOK ANOTHER 🐾
                  </button>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div key="timer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center">
                 <OpenEggCharacter type={currentType} isBoiling={isActive} />
                 
                 {isEditing ? (
                   <form onSubmit={handleTimeSubmit} className="mt-4 flex items-center gap-3">
                     <input 
                       ref={inputRef}
                       autoFocus
                       onBlur={handleTimeSubmit}
                       defaultValue={formatTime(timeLeft)}
                       className="w-32 sm:w-48 text-5xl sm:text-7xl font-black bg-transparent text-zinc-800 dark:text-white border-b-4 border-yellow-400 dark:border-orange-600 outline-none text-center tabular-nums"
                     />
                     <button type="submit" className="w-10 h-10 bg-yellow-400 dark:bg-orange-600 rounded-full text-white shadow-lg flex items-center justify-center">
                       <Check size={24} strokeWidth={3} />
                     </button>
                   </form>
                 ) : (
                   <h1 
                     onClick={() => !isActive && setIsEditing(true)}
                     className={`mt-4 text-7xl sm:text-9xl font-black text-zinc-800 dark:text-white tracking-tighter tabular-nums cursor-pointer hover:scale-105 transition-all drop-shadow-sm ${!isActive && 'hover:text-yellow-500 dark:hover:text-orange-500'}`}
                   >
                     {formatTime(timeLeft)}
                   </h1>
                 )}
              </motion.div>
            )}
         </AnimatePresence>
      </div>

      {/* Presets Grid */}
      <div className="grid grid-cols-3 gap-3 w-full mb-6 max-w-sm px-4">
        {PRESETS.map((p) => (
          <motion.button
            key={p.label}
            onClick={() => applyPreset(p)}
            whileTap={{ scale: 0.95 }}
            className={`p-3 rounded-[24px] border-2 transition-all duration-300 flex flex-col items-center ${
              currentType === p.type 
                ? 'bg-yellow-400 border-yellow-200 dark:bg-orange-600 dark:border-orange-500 text-white shadow-lg scale-105' 
                : 'bg-white border-white dark:bg-zinc-900 dark:border-zinc-900 text-zinc-400 dark:text-zinc-600'
            }`}
          >
            <span className="text-3xl mb-1">{p.icon}</span>
            <span className="text-[9px] font-black uppercase tracking-widest">{p.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-10">
        <button 
          onClick={handleReset} 
          className="w-12 h-12 rounded-full bg-white dark:bg-zinc-900 text-zinc-300 dark:text-zinc-700 hover:text-yellow-500 dark:hover:text-orange-500 transition-all flex items-center justify-center shadow-md border-2 border-transparent hover:border-yellow-200 dark:hover:border-orange-900"
        >
          <RotateCcw size={22} />
        </button>

        <div className="relative">
          <button
            onClick={isActive ? handlePause : handleStart}
            disabled={finished || isEditing}
            className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center shadow-2xl transition-all active:scale-90 relative z-10 border-[8px] border-[#FFFBEC] dark:border-black ${
              isActive 
                ? 'bg-rose-500 text-white' 
                : 'bg-yellow-400 dark:bg-orange-600 text-white'
            } disabled:opacity-50`}
          >
            {isActive ? <Pause size={44} fill="currentColor" /> : <Play size={44} className="ml-1.5" fill="currentColor" />}
          </button>

          <AnimatePresence>
            {showPaw && (
              <motion.div
                initial={{ y: 60, x: 60, opacity: 0, rotate: 45 }}
                animate={{ y: 0, x: 0, opacity: 1, rotate: 20 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "backOut" }}
                className="absolute -top-10 -right-10 text-8xl z-20 pointer-events-none drop-shadow-2xl"
              >
                🐾
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="w-12 h-12 flex items-center justify-center text-yellow-300 dark:text-orange-900/40">
          <Sparkles size={32} className="animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default Timer;
