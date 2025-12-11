"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";

const videos = [
  {
    id: 1,
    src: "/videolar/WhatsApp Video 2025-12-11 at 10.08.34.mp4",
    title: "Hayvanlarımız 1",
  },
  {
    id: 2,
    src: "/videolar/WhatsApp Video 2025-12-11 at 10.08.52.mp4",
    title: "Hayvanlarımız 2",
  },
  {
    id: 3,
    src: "/videolar/WhatsApp Video 2025-12-11 at 10.08.56.mp4",
    title: "Hayvanlarımız 3",
  },
  {
    id: 4,
    src: "/videolar/WhatsApp Video 2025-12-11 at 10.09.11.mp4",
    title: "Hayvanlarımız 4",
  },
  {
    id: 5,
    src: "/videolar/WhatsApp Video 2025-12-11 at 10.11.27.mp4",
    title: "Hayvanlarımız 5",
  },
  {
    id: 6,
    src: "/videolar/WhatsApp Video 2025-12-11 at 10.11.33.mp4",
    title: "Hayvanlarımız 6",
  },
];

export default function Gallery() {
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const handleVideoClick = (id: number) => {
    if (playingId === id) {
      setPlayingId(null);
    } else {
      setPlayingId(id);
    }
  };

  return (
    <section
      id="hayvanlar"
      className="py-20 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
            Hayvanlarımız
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Sağlıklı, belgeli ve veteriner kontrollü büyükbaş hayvanlarımızı
            keşfedin.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="relative group cursor-pointer"
              onMouseEnter={() => setHoveredId(video.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => handleVideoClick(video.id)}
            >
              <div className="relative h-[300px] rounded-xl overflow-hidden shadow-lg bg-gray-900">
                {playingId === video.id ? (
                  <video
                    src={video.src}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                    onEnded={() => setPlayingId(null)}
                    style={{ WebkitPlaysinline: true } as React.CSSProperties}
                  />
                ) : (
                  <>
                    <video
                      src={video.src}
                      className="w-full h-full object-cover opacity-60"
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      style={{ WebkitPlaysinline: true } as React.CSSProperties}
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent transition-opacity duration-300 ${
                        hoveredId === video.id ? "opacity-80" : "opacity-60"
                      }`}
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                      <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{
                          scale: hoveredId === video.id ? 1.1 : 1,
                        }}
                        className="bg-white/20 backdrop-blur-sm rounded-full p-4 mb-4"
                      >
                        <Play size={40} fill="white" />
                      </motion.div>
                      <h3 className="text-xl font-bold">{video.title}</h3>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="#iletisim"
            className="inline-flex items-center space-x-2 bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <span>İletişime Geç</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

