"use client";

import { motion } from "framer-motion";
import { Award, Users, MapPin } from "lucide-react";

const stats = [
  { icon: Award, value: "15+", label: "Yıllık Tecrübe" },
  { icon: Users, value: "1000+", label: "Mutlu Müşteri" },
  { icon: MapPin, value: "81", label: "İle Sevkiyat" },
];

export default function About() {
  return (
    <section
      id="hakkimizda"
      className="py-20 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
              Hakkımızda
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Mert Hayvancılık olarak, Kars merkezli faaliyet gösteren, sektörde
              güvenilirliği ve kaliteyi ön planda tutan bir büyükbaş hayvancılık
              firmasıyız. Yılların verdiği tecrübe ve müşteri memnuniyeti odaklı
              yaklaşımımızla, Türkiye'nin dört bir yanına hizmet vermekteyiz.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Hayvanlarımızın sağlığı ve kalitesi bizim için en önemli önceliktir.
              Tüm hayvanlarımız düzenli veteriner kontrolünden geçer ve belgeli
              olarak satışa sunulur. Ziraat Bankası kredisine uygun belgelerle,
              müşterilerimizin işlemlerini kolaylaştırıyoruz.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed font-semibold text-primary">
              Şehir dışından gelen tüccar ve müşterilerimizi tesislerimizde ücretsiz
              misafir ediyoruz. Bu, Anadolu misafirperverliğinin bir göstergesidir.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="text-center p-4 bg-gray-50 rounded-lg"
                  >
                    <Icon className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-2xl font-bold text-primary">{stat.value}</p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

