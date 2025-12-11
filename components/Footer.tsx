"use client";

import { Phone, Mail, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer id="iletisim" className="bg-primary-dark text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="text-xl font-bold">Mert Hayvancılık</span>
            </div>
            <p className="text-white/80 leading-relaxed">
              Kars merkezli, güvenilir büyükbaş hayvancılık hizmeti. Türkiye'nin
              dört bir yanına kaliteli hayvan sevkiyatı.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Hızlı Linkler</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#anasayfa" className="text-white/80 hover:text-accent transition-colors">
                  Anasayfa
                </Link>
              </li>
              <li>
                <Link href="#hizmetler" className="text-white/80 hover:text-accent transition-colors">
                  Hizmetlerimiz
                </Link>
              </li>
              <li>
                <Link href="#hayvanlar" className="text-white/80 hover:text-accent transition-colors">
                  Hayvanlarımız
                </Link>
              </li>
              <li>
                <Link href="#hakkimizda" className="text-white/80 hover:text-accent transition-colors">
                  Hakkımızda
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">İletişim</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-accent mt-1 flex-shrink-0" />
                <span className="text-white/80">
                  Kars Merkez, Türkiye
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-accent flex-shrink-0" />
                <a
                  href="tel:+905330488236"
                  className="text-white/80 hover:text-accent transition-colors"
                >
                  +90 533 048 82 36
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-accent flex-shrink-0" />
                <a
                  href="mailto:info@merthayvancilik.com"
                  className="text-white/80 hover:text-accent transition-colors"
                >
                  info@merthayvancilik.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/20 pt-8 text-center space-y-2">
          <p className="text-white/60">
            © {new Date().getFullYear()} Mert Hayvancılık. Tüm hakları saklıdır.
          </p>
          <p className="text-white/60">
            <a
              href="tel:+905467443991"
              className="hover:text-accent transition-colors underline"
            >
              Gökhan Demirci tarafından tasarlanmıştır
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

