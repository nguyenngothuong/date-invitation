import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart } from 'lucide-react';

export const RSVP: React.FC = () => {
    const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
    const [isAccepted, setIsAccepted] = useState(false);

    const handleYes = () => {
        setIsAccepted(true);
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const random = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);
    };

    const moveNoButton = () => {
        const x = Math.random() * 200 - 100;
        const y = Math.random() * 200 - 100;
        setNoBtnPosition({ x, y });
    };

    return (
        <div className="py-32 text-center px-4 bg-[#f2e8cf]/30 min-h-[60vh] flex flex-col justify-center items-center font-serif">
            {!isAccepted ? (
                <>
                    <h2 className="text-4xl md:text-6xl font-bold text-romantic-red mb-12 font-cursive px-4 leading-tight">
                        Em sẽ đi cùng anh chứ?
                    </h2>
                    <div className="flex flex-col md:flex-row gap-10 items-center justify-center relative h-52 w-full max-w-md mx-auto">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleYes}
                            className="bg-romantic-red text-white px-12 py-5 rounded-md text-2xl font-bold shadow-xl hover:bg-red-800 transition-colors flex items-center gap-3 z-10 font-serif tracking-widest"
                        >
                            Em đồng ý
                        </motion.button>

                        <motion.button
                            animate={noBtnPosition}
                            onHoverStart={moveNoButton}
                            onClick={moveNoButton}
                            className="bg-stone-400 text-white px-12 py-5 rounded-md text-2xl font-bold shadow-lg cursor-pointer flex items-center gap-3 absolute md:relative z-0 font-serif"
                            style={{ transition: 'all 0.2s ease' }}
                        >
                            Hết bận rồi mới đi
                        </motion.button>
                    </div>
                </>
            ) : (
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-[#fffcf5] p-12 md:p-20 rounded-sm shadow-2xl max-w-2xl mx-auto border border-romantic-red/20 relative"
                >
                    <div className="absolute top-4 right-4 text-romantic-red/10">
                        <Heart size={100} fill="currentColor" />
                    </div>
                    <h3 className="text-5xl font-bold text-romantic-red mb-6 font-cursive">Tuyệt vời quá! ❤️</h3>
                    <p className="text-2xl text-gray-800 font-serif italic mb-6">
                        "Anh đã chuẩn bị mọi thứ sẵn sàng. <br /> Hẹn gặp công chúa của anh vào 18:00 tối nay nhé!"
                    </p>
                    <div className="w-20 h-px bg-romantic-red/30 mx-auto mb-6"></div>
                    <p className="text-sm text-gray-500 font-serif uppercase tracking-widest">
                        Xác nhận booking thành công
                    </p>
                </motion.div>
            )}
        </div>
    );
};
