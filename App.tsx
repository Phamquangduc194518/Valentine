
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Gift, ChevronDown, Sparkles, MapPin, Quote, VolumeX, Music, Stars, Flower } from 'lucide-react';
import confetti from 'canvas-confetti';
import Slide from './components/Slide';
import { generateRomanticNote } from './services/gemini';

const App: React.FC = () => {
  const [aiMessage, setAiMessage] = useState<string>("");
  const [isGiftRevealed, setIsGiftRevealed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false); // Trạng thái bắt đầu trải nghiệm
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const fetchMessage = async () => {
      const msg = await generateRomanticNote("first date");
      setAiMessage(msg);
      // Giả lập loading mượt mà
      setTimeout(() => setLoading(false), 2000);
    };
    fetchMessage();

    // Khởi tạo audio sẵn sàng
    audioRef.current = new Audio("https://firebasestorage.googleapis.com/v0/b/driving-center-4f71d.firebasestorage.app/o/nhac_giang_sinh%2Fsnaptt.me-87974808.mp3?alt=media&token=877d2bde-096f-47f2-9b38-783c493c1c11"); 
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => { audioRef.current?.pause(); };
  }, []);

  // Hàm bắt đầu trải nghiệm: Phát nhạc và ẩn overlay
  const handleStartExperience = () => {
    setHasStarted(true);
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.log("Audio play failed:", err);
      });
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) { 
        audioRef.current.pause(); 
        setIsPlaying(false);
      } 
      else { 
        audioRef.current.play().catch(() => {}); 
        setIsPlaying(true);
      }
    }
  };

  const handleRevealGift = () => {
    setIsGiftRevealed(true);
    const love = confetti.shapeFromPath({ path: 'M0 10 C0 6, 3 2, 10 2 C15 2, 20 6, 20 10 C20 18, 10 24, 10 24 C10 24, 0 18, 0 10' });
    
    confetti({
      shapes: [love],
      particleCount: 40,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#fb7185', '#f472b6', '#ff0000']
    });
  };

  const Petals = () => (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {[...Array(10)].map((_, i) => (
        <div key={i} className="petal" style={{
          left: `${Math.random() * 100}%`,
          animationDuration: `${12 + Math.random() * 8}s`,
          animationDelay: `${Math.random() * 5}s`,
          width: '14px',
          height: '14px',
          background: 'rgba(251, 113, 133, 0.25)',
          borderRadius: '50% 0 50% 50%',
          filter: 'blur(0.5px)'
        }} />
      ))}
    </div>
  );

  // Màn hình Loading ban đầu
  if (loading) {
    return (
      <div className="h-[100dvh] w-full flex flex-col items-center justify-center bg-white">
        <div className="relative">
          <motion.div animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }} transition={{ repeat: Infinity, duration: 2 }} className="text-rose-400">
            <Heart size={60} fill="currentColor" />
          </motion.div>
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 8, ease: "linear" }} className="absolute -inset-4 border-2 border-dashed border-rose-100 rounded-full" />
        </div>
        <p className="mt-10 font-romantic text-2xl text-rose-300 tracking-widest">Đang chuẩn bị bất ngờ...</p>
      </div>
    );
  }

  // Màn hình Chào mừng (Cần tương tác để phát nhạc)
  if (!hasStarted) {
    return (
      <div className="h-[100dvh] w-full flex flex-col items-center justify-center bg-[#fffcfc] px-10 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-rose-50/50 to-transparent" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="z-10 space-y-8"
        >
          <div className="flex justify-center">
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 4 }}
              className="text-rose-400"
            >
              <Heart size={48} fill="currentColor" />
            </motion.div>
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-romantic font-bold text-rose-600">Dành riêng cho em</h2>
            <p className="text-sm text-slate-500 font-medium leading-relaxed italic">
              "Anh có một điều nhỏ muốn gửi gắm, <br/> em hãy bật âm thanh để cảm nhận nhé."
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStartExperience}
            className="px-8 py-4 bg-rose-500 text-white rounded-full shadow-lg shadow-rose-200 text-xs font-bold uppercase tracking-[0.2em] transition-all"
          >
            Bắt đầu khám phá
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <main ref={mainRef} className="h-[100dvh] overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar relative">
      <Petals />

      {/* Floating Music Indicator */}
      <div className="fixed top-6 right-6 z-[100] flex items-center gap-3">
        {isPlaying && (
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-0.5 items-end h-4">
             {[...Array(3)].map((_, i) => (
               <motion.div key={i} animate={{ height: [4, 12, 4] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }} className="w-0.5 bg-rose-400 rounded-full" />
             ))}
           </motion.div>
        )}
        <motion.button
          whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={toggleMusic}
          className={`w-12 h-12 rounded-full shadow-xl flex items-center justify-center transition-all duration-500 backdrop-blur-md ${
            isPlaying ? 'bg-rose-500 text-white shadow-rose-200' : 'bg-white/90 text-rose-400 border border-rose-100'
          }`}
        >
          {isPlaying ? <Music size={20} /> : <VolumeX size={20} />}
        </motion.button>
      </div>

      {/* Slide 1: Intro */}
      <Slide id="intro" bgColor="bg-[#fffcfc]" pattern="hearts">
        <div className="flex flex-col items-center text-center space-y-8 px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} 
            className="flex items-center gap-3"
          >
            <div className="h-px w-8 bg-rose-200" />
            <span className="text-[10px] font-bold text-rose-400 tracking-[0.4em] uppercase">Private Surprise</span>
            <div className="h-px w-8 bg-rose-200" />
          </motion.div>
          
          <div className="space-y-2">
            <h1 className="text-6xl md:text-7xl font-romantic font-bold text-rose-600 drop-shadow-sm">
              Gửi <span className="text-rose-400 relative">
                Em
                <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute -top-2 -right-4"><Sparkles size={16} /></motion.span>
              </span>
            </h1>
            <p className="text-lg text-slate-500 italic font-serif-italic opacity-80">"Một nhành hoa nhỏ cho ngày Valentine ngọt ngào."</p>
          </div>

          <motion.div className="float-anim relative">
            <div className="absolute inset-0 bg-rose-100/50 rounded-sm blur-2xl -z-10 transform scale-110" />
            <div className="w-48 h-64 bg-white p-2.5 pb-10 shadow-2xl -rotate-2 border border-rose-50 rounded-sm relative">
              <img src="https://images.unsplash.com/photo-1516589174184-c6848b116761?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover rounded-sm grayscale-[20%]" alt="Art" />
              <div className="absolute bottom-2 left-0 w-full text-center font-romantic text-lg text-rose-300">A special one</div>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 w-full flex flex-col items-center opacity-30">
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>
            <ChevronDown size={24} className="text-rose-400" />
          </motion.div>
        </div>
      </Slide>

      {/* Slide 2: Memory */}
      <Slide id="memory" bgColor="bg-white" pattern="stars">
        <div className="flex flex-col items-center gap-10 w-full px-8 text-center max-sm:max-w-xs">
          <motion.div 
            initial={{ rotate: -5 }} whileInView={{ rotate: 1 }}
            className="relative bg-white p-3 pb-16 shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-slate-100 rounded-sm"
          >
            <div className="w-64 h-64 md:w-72 md:h-72 overflow-hidden rounded-sm relative">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              <img src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Date" />
            </div>
            <div className="absolute bottom-4 left-0 w-full font-romantic text-2xl text-slate-400 italic">Moments we shared...</div>
          </motion.div>
          
          <div className="space-y-4">
            <h2 className="text-4xl font-romantic font-bold text-rose-600 flex items-center justify-center gap-2">
               <Stars size={18} className="text-amber-300" /> 
               Anh vẫn nhớ 
               <Stars size={18} className="text-amber-300" />
            </h2>
            <p className="text-base text-slate-600 leading-relaxed font-medium px-2">"Ánh mắt và nụ cười rạng rỡ của em hôm đó là điều đẹp nhất mà anh luôn lưu giữ trong tâm trí."</p>
          </div>
        </div>
      </Slide>

      {/* Slide 3: Letter */}
      <Slide id="message" bgColor="bg-[#fffafa]" pattern="flowers">
        <div className="w-full max-w-[90%] md:max-w-md relative">
          <div className="absolute inset-0 bg-rose-100/30 rounded-3xl transform rotate-2 -z-10" />
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            className="w-full bg-white rounded-3xl shadow-[0_25px_80px_rgba(251,113,133,0.15)] border border-rose-50 overflow-hidden relative"
          >
            <div className="absolute top-4 right-4 text-rose-100/40"><Heart size={60} /></div>

            <div className="p-10 md:p-12 text-center space-y-8">
              <div className="flex justify-center"><Quote size={30} className="text-rose-200" fill="currentColor" /></div>
              
              <div className="text-xl md:text-2xl font-serif-italic text-slate-800 leading-[1.7] italic px-1">
                {aiMessage || "Dù mới bắt đầu, nhưng buổi hẹn đầu đã để lại ấn tượng thật đẹp. Valentine này không ở cạnh em, anh gửi chút ngọt ngào này thay lời chúc nhé!"}
              </div>
              
              <div className="flex items-center justify-center gap-3">
                <div className="h-px w-6 bg-rose-100" />
                <Flower size={16} className="text-rose-300" />
                <div className="h-px w-6 bg-rose-100" />
              </div>

              <div className="space-y-1">
                <p className="font-romantic text-3xl text-rose-500">Thân gửi em,</p>
                <p className="text-[10px] font-black text-rose-300 uppercase tracking-[0.5em] mt-2">Valentine Celebration 2024</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Slide>

      {/* Slide 4: Gift */}
      <Slide id="gift" bgColor="bg-[#fffcfc]">
        <div className="flex flex-col items-center gap-12 w-full px-6 text-center max-w-sm">
          <div className="space-y-3">
             <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="inline-block"><Gift size={32} className="text-rose-400" /></motion.div>
             <h2 className="text-4xl font-romantic font-bold text-rose-600">Bất ngờ cuối...</h2>
             <p className="text-[10px] text-rose-300 font-black tracking-[0.3em] uppercase">Chạm nhẹ để mở hộp quà</p>
          </div>
          
          <AnimatePresence mode="wait">
            {!isGiftRevealed ? (
              <motion.div
                key="box" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleRevealGift}
                className="relative cursor-pointer group"
              >
                <div className="absolute inset-0 bg-rose-400 blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity animate-pulse" />
                
                <motion.div 
                  animate={{ y: [0, -10, 0] }} transition={{ duration: 2.5, repeat: Infinity }}
                  className="relative z-10 bg-white p-14 rounded-[3rem] shadow-[0_20px_50px_rgba(251,113,133,0.1)] border border-rose-50 flex flex-col items-center"
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-rose-400 to-rose-600 rounded-full flex items-center justify-center text-white shadow-lg ring-8 ring-rose-50">
                    <Gift size={40} />
                  </div>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="info" initial={{ opacity: 0, scale: 0.9, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-rose-50 space-y-6 relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 text-rose-50/50"><MapPin size={120} /></div>
                
                <MapPin className="text-rose-500 mx-auto" size={40} />
                <h4 className="font-bold text-slate-800 text-xl tracking-tight">Dành riêng cho em...</h4>
                <p className="text-slate-600 text-[15px] leading-relaxed font-medium">
                  "Hãy ghé qua quầy lễ tân chung cư của em vào lúc <span className="text-rose-600 font-bold underline decoration-rose-200">20:00 tối nay</span>. Anh đã chuẩn bị một bó hồng Ohara và chiếc bánh kem nhỏ xinh đang đợi chủ nhân của nó."
                </p>
                
                <div className="pt-4 border-t border-rose-50">
                   <div className="bg-rose-50 text-rose-600 py-4 px-6 rounded-2xl font-mono text-base font-bold tracking-[0.4em] shadow-inner">
                    MY-VALENTINE
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Slide>

      {/* Slide 5: Closing */}
      <Slide id="closing" bgColor="bg-rose-600">
        <div className="text-center px-10 space-y-12 relative">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute -top-20 -left-10 text-white/10"><Flower size={100} /></motion.div>
          
          <div className="space-y-4">
            <motion.h2 
              initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }}
              className="text-7xl font-romantic font-bold text-white drop-shadow-lg"
            >
              Happy <br/> Valentine!
            </motion.h2>
            <div className="h-1 w-20 bg-white/30 mx-auto rounded-full" />
          </div>

          <p className="text-xl text-rose-50 italic font-light max-w-xs mx-auto leading-relaxed opacity-90">"Chúc người con gái tuyệt vời của anh luôn rạng rỡ và hạnh phúc. Hẹn gặp lại em thật sớm nhé!"</p>
          
          <div className="flex justify-center gap-5">
            {[...Array(3)].map((_, i) => (
              <motion.div key={i} animate={{ scale: [1, 1.4, 1] }} transition={{ delay: i * 0.3, repeat: Infinity, duration: 2.5 }}>
                <Heart size={20} fill="white" className="text-white/60" />
              </motion.div>
            ))}
          </div>

          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.2)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-14 py-4 bg-white/10 text-white rounded-full border border-white/30 text-[10px] font-black uppercase tracking-[0.5em] backdrop-blur-md shadow-2xl transition-all"
          >
            Quay lại từ đầu
          </motion.button>
        </div>
        
        <div className="absolute bottom-6 w-full text-center text-[8px] text-white/30 uppercase tracking-[0.6em] font-bold">
          Handcrafted with love • 2024
        </div>
      </Slide>
    </main>
  );
};

export default App;
