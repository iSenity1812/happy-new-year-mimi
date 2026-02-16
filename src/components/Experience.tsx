'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useState } from 'react';
import MusicCard from './MusicCard';
import PhotoString from './PhotoString';

interface ExperienceProps {
  name?: string;
}

export default function Experience({ name = "bạn" }: ExperienceProps) {
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null);
  
  return (
    <main className="relative w-full overflow-x-hidden bg-deep-space text-champagne-gold">
      <MusicCard />
      
      {/* Section 1: Opening */}
      <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2 }}
          className="w-64 h-64 rounded-full bg-linear-to-t from-sunset-orange to-champagne-gold blur-3xl absolute"
        />
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="text-4xl md:text-6xl font-serif z-10 text-center"
        >
          Tết 2026 đang đến...
        </motion.h1>
         <motion.div
           animate={{ y: [0, 10, 0] }}
           transition={{ repeat: Infinity, duration: 2 }}
           className="absolute bottom-10 z-10"
         >
           <span className="text-sm opacity-50">Cuộn xuống</span>
         </motion.div>
      </section>

      {/* Section 2: Photo Journey */}
      <PhotoString />

      {/* Section 3: Emotional Build-up */}
      <section className="min-h-screen flex flex-col items-center justify-center py-20 px-4 space-y-12">
        {["Một năm mới...", "Một hành trình mới...", "Và anh vẫn muốn đi cùng em."].map((text, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: i * 0.5, duration: 1 }}
            className="text-2xl md:text-4xl font-serif text-center"
          >
            {text}
          </motion.p>
        ))}
      </section>

      {/* Section 4: Message Selection */}
      <section className={cn("min-h-screen flex flex-col items-center justify-center py-20 transition-opacity duration-1000", selectedMessage ? "opacity-0 pointer-events-none absolute" : "opacity-100")}>
        <h2 className="text-3xl font-serif mb-12 text-center text-sunset-orange">Chọn lời chúc anh muốn gửi đến em:</h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl px-4 w-full">
           {/* Option 1 */}
           <motion.div
             whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(253, 94, 83, 0.3)" }}
             onClick={() => setSelectedMessage(1)}
             className="p-8 border border-champagne-gold/30 rounded-2xl bg-deep-space/80 backdrop-blur-md cursor-pointer hover:border-sunset-orange transition-colors group"
           >
              <h3 className="text-xl font-bold mb-4 text-champagne-gold group-hover:text-sunset-orange">Thông điệp 1</h3>
              <p className="text-sm opacity-70 line-clamp-3">Chúc em yêu năm mới 2026 luôn xinh đẹp, rạng rỡ như ánh nắng đầu xuân...</p>
           </motion.div>

           {/* Option 2 */}
           <motion.div
             whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(253, 94, 83, 0.3)" }}
             onClick={() => setSelectedMessage(2)}
             className="p-8 border border-champagne-gold/30 rounded-2xl bg-deep-space/80 backdrop-blur-md cursor-pointer hover:border-sunset-orange transition-colors group"
           >
              <h3 className="text-xl font-bold mb-4 text-champagne-gold group-hover:text-sunset-orange">Thông điệp 2</h3>
              <p className="text-sm opacity-70 line-clamp-3">Năm mới đến rồi, chúc cô gái anh thương luôn vui vẻ, bình an...</p>
           </motion.div>
        </div>
      </section>

      {/* Final Section - Revealed on Selection */}
      {selectedMessage && (
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1.5 }}
           className="fixed inset-0 z-50 bg-deep-space flex flex-col items-center justify-center p-8 text-center"
        >
           <motion.div
             initial={{ scale: 0.9, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ delay: 0.5, duration: 1 }}
             className="max-w-3xl space-y-8 border p-12 border-champagne-gold rounded-3xl relative overflow-hidden"
           >
              <div className="absolute top-0 left-0 w-full h-2 bg-linear-to-r from-transparent via-sunset-orange to-transparent" />
              <div className="absolute bottom-0 left-0 w-full h-2 bg-linear-to-r from-transparent via-sunset-orange to-transparent" />
              
              {selectedMessage === 1 ? (
                <div className="space-y-6">
                   <p className="text-2xl md:text-3xl font-serif leading-relaxed">
                     &quot;Chúc <span className="text-sunset-orange capitalize">{name}</span> năm mới 2026 luôn xinh đẹp, rạng rỡ như ánh nắng đầu xuân.
                     Mong mọi điều may mắn, hạnh phúc và thành công sẽ đến với em.&quot;
                   </p>
                   <p className="text-xl italic text-sunset-orange mt-8">
                     &quot;Anh sẽ luôn ở bên cạnh em, không chỉ năm nay mà là thật nhiều năm sau nữa.&quot;
                   </p>
                </div>
              ) : (
                <div className="space-y-6">
                   <p className="text-2xl md:text-3xl font-serif leading-relaxed">
                     &quot;Năm mới đến rồi, chúc {name} luôn vui vẻ, bình an và đạt được mọi ước mơ.&quot;
                   </p>
                   <p className="text-xl italic text-sunset-orange mt-8">
                     &quot;Hy vọng 2026 sẽ là một năm chúng ta cùng nhau tạo thêm thật nhiều kỷ niệm đẹp.&quot;
                   </p>
                </div>
              )}
           </motion.div>

           <motion.button
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 3 }}
             onClick={() => window.location.reload()}
             className="mt-12 text-sm opacity-50 hover:opacity-100 hover:text-sunset-orange transition-colors"
           >
             Xem lại hành trình
           </motion.button>
        </motion.div>
      )}
    </main>
  );
}
