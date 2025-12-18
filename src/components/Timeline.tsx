import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Utensils, Star, Car } from 'lucide-react';

const timelineEvents = [
    {
        time: "18:00",
        title: "Chuyến xe tình yêu",
        description: "Anh sẽ qua đón em. Hãy diện bộ váy xinh nhất mà em thích nhé!",
        icon: Car
    },
    {
        time: "18:30",
        title: "Bữa tối lãng mạn",
        description: "Một không gian ấm cúng với nến, hoa và món ăn em yêu thích.",
        icon: Utensils
    },
    {
        time: "20:30",
        title: "Ngắm sao & Trò chuyện",
        description: "Cùng nhau dạo phố, nhâm nhi chút đồ uống và kể cho nhau nghe những câu chuyện.",
        icon: Star
    },
    {
        time: "22:00",
        title: "Đưa nàng về dinh",
        description: "Kết thúc buổi tối hoàn hảo, đưa công chúa về nhà an toàn.",
        icon: Clock
    }
];

export const Timeline: React.FC = () => {
    return (
        <div className="py-24 px-4 max-w-4xl mx-auto font-serif">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl text-center font-bold text-romantic-red mb-20 font-cursive"
            >
                Kế hoạch của chúng mình
            </motion.h2>

            <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-pink-200 transform md:-translate-x-1/2"></div>

                {timelineEvents.map((event, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className={`flex flex-col md:flex-row items-center mb-16 relative ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                            }`}
                    >
                        {/* Empty half for desktop layout spacing */}
                        <div className="hidden md:block w-1/2"></div>

                        {/* Icon node */}
                        <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 bg-[#fffcf5] border border-romantic-red/30 rounded-full p-3 z-10 text-romantic-red shadow-sm">
                            <event.icon size={20} />
                        </div>

                        {/* Content card */}
                        <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-10">
                            <div className="bg-[#fffcf5] p-8 rounded-sm shadow-sm border border-black/5 hover:shadow-md transition-shadow relative">
                                <div className="absolute top-0 left-0 w-full h-1 bg-romantic-red/10"></div>
                                <div className="text-romantic-red font-cursive text-2xl mb-3">
                                    {event.time}
                                </div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-3 border-b border-black/5 pb-2">{event.title}</h3>
                                <p className="text-gray-700 leading-relaxed italic">{event.description}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
