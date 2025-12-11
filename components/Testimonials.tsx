"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    name: "Mehmet Yılmaz",
    location: "Ankara",
    text: "Mert Hayvancılık'tan aldığım hayvanlar çok sağlıklı. Belgeleri eksiksiz, Ziraat Bankası kredisi için hiç sorun yaşamadım. Ayrıca tesislerinde misafir edildik, gerçekten çok misafirperverler.",
    rating: 5,
  },
  {
    id: 2,
    name: "Ayşe Demir",
    location: "İzmir",
    text: "Kars'tan İzmir'e kadar güvenle geldi. Hayvanlar veteriner kontrolünden geçmiş, belgeleri tam. Müşteri hizmetleri de çok iyi. Teşekkürler Mert Hayvancılık!",
    rating: 5,
  },
  {
    id: 3,
    name: "Ali Kaya",
    location: "Bursa",
    text: "15 yıllık tecrübeleri gerçekten belli oluyor. Profesyonel yaklaşımları ve güvenilir hizmetleri sayesinde artık tek tercihim Mert Hayvancılık.",
    rating: 5,
  },
  {
    id: 4,
    name: "Fatma Şahin",
    location: "Antalya",
    text: "Ücretsiz konaklama hizmeti gerçekten harika. Kars'a gittiğimizde bizi tesislerinde ağırladılar. Hem hayvanlar kaliteli hem de hizmet mükemmel.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Müşteri Yorumları
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Müşterilerimizin deneyimleri bizim için en değerli referans.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/20"
          >
            <Quote className="w-12 h-12 text-accent mb-6" />
            <p className="text-lg md:text-xl leading-relaxed mb-6 text-white/90">
              "{testimonials[currentIndex].text}"
            </p>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-xl mb-1">
                  {testimonials[currentIndex].name}
                </p>
                <p className="text-white/70">{testimonials[currentIndex].location}</p>
              </div>
              <div className="flex space-x-1">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-accent fill-accent" />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Navigation Dots */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-accent w-8"
                    : "bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

