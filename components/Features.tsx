"use client";

import { motion } from "framer-motion";
import { Truck, CreditCard, Home, Shield } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Tüm Türkiye'ye Sevkiyat",
    description: "Kars'tan 81 ile güvenli nakliye imkanı. Profesyonel taşıma hizmeti ile hayvanlarınız güvenle ulaşır.",
    color: "bg-blue-500",
  },
  {
    icon: CreditCard,
    title: "Ziraat Bankası Kredisi",
    description: "Krediye tam uygun, belgeli ve küpeli satışlar. Ziraat Bankası kredisi ile kolay ödeme imkanı.",
    color: "bg-green-600",
  },
  {
    icon: Home,
    title: "Ücretsiz Konaklama",
    description: "Şehir dışından gelen tüccar ve müşterilerimizi tesislerimizde ücretsiz misafir ediyoruz. Anadolu misafirperverliği bizim geleneğimiz.",
    color: "bg-amber-500",
    highlight: true,
  },
  {
    icon: Shield,
    title: "Veteriner Kontrolü",
    description: "Sağlıklı ve aşılı hayvanlar. Tüm hayvanlarımız düzenli veteriner kontrolünden geçer.",
    color: "bg-red-500",
  },
];

export default function Features() {
  return (
    <section
      id="hizmetler"
      className="py-20 bg-gradient-to-b from-white to-gray-50"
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
            Neden Mert Hayvancılık?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Güvenilir hizmet anlayışımız ve müşteri memnuniyeti odaklı yaklaşımımızla
            sektörde öncüyüz.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`relative bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                  feature.highlight
                    ? "ring-2 ring-accent ring-offset-2 border-2 border-accent"
                    : ""
                }`}
              >
                {feature.highlight && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-accent text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Özel Hizmet
                  </div>
                )}
                <div
                  className={`w-16 h-16 ${feature.color} rounded-lg flex items-center justify-center mb-4 mx-auto`}
                >
                  <Icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Ziraat Bankası Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 flex justify-center"
        >
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-lg shadow-lg flex items-center space-x-4">
            <div className="bg-white rounded-lg p-2">
              <CreditCard size={32} className="text-green-600" />
            </div>
            <div>
              <p className="font-bold text-lg">Ziraat Bankası Kredisine Uygun</p>
              <p className="text-sm text-green-100">
                Belgeli ve küpeli satışlar ile kredi başvurunuzu kolaylaştırıyoruz
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

