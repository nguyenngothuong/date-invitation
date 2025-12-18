import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface HeroProps {
    onOpen: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpen }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleOpen = () => {
        setIsOpen(true);
        setTimeout(onOpen, 800);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#fdfcf0] to-[#f2e8cf] p-4 text-center">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative max-w-2xl w-full bg-[#fffcf5] p-10 md:p-16 rounded-sm shadow-[0_10px_30px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.05)] border-t-[12px] border-romantic-red relative overflow-hidden"
            >
                {/* Paper fold effect */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/20 to-transparent pointer-events-none"></div>

                <div className="text-romantic-red mb-8">
                    <Heart className="w-16 h-16 mx-auto fill-romantic-red opacity-80" />
                </div>

                {!isOpen ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 font-cursive leading-tight">
                            Tối nay em rảnh không?
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-700 mb-10 font-serif italic">
                            "Anh có một bất ngờ nhỏ dành riêng cho em. <br /> Một buổi tối đặc biệt chúng mình bên nhau..."
                        </p>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleOpen}
                            className="bg-romantic-red text-white px-10 py-4 rounded-md text-xl shadow-lg hover:bg-red-800 transition-colors flex items-center gap-2 mx-auto font-serif tracking-wide"
                        >
                            Mở thư gửi em
                        </motion.button>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-2xl text-romantic-red font-medium"
                    >
                        Đang mở...
                    </motion.div>
                )}
            </motion.div>

            {/* Background floating hearts */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-pink-200"
                        initial={{
                            x: Math.random() * window.innerWidth,
                            y: window.innerHeight + 100
                        }}
                        animate={{
                            y: -100,
                            x: Math.random() * window.innerWidth
                        }}
                        transition={{
                            duration: 10 + Math.random() * 10,
                            repeat: Infinity,
                            ease: "linear",
                            delay: Math.random() * 5
                        }}
                    >
                        <Heart size={30 + Math.random() * 40} />
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
