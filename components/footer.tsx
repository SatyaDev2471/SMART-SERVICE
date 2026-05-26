"use client"

import { motion } from "framer-motion"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { translations, serviceOptions } from "@/lib/translations"

const WHATSAPP_NUMBER = "919739767666"
const PHONE_NUMBER = "9739767666"
const EMAIL = "ravi.balajishetty@gmail.com"
const ADDRESS = "#169/2, 1st Main, Taralabalu Badavane, Davagere - 577005"
const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/PdjsuSLUXdJ5L5XK7?g_st=aw"

export function Footer() {
  const { language, t } = useLanguage()

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  const quickLinks = [
    { id: "home", label: t(translations.nav.home.kn, translations.nav.home.en) },
    { id: "services", label: t(translations.nav.services.kn, translations.nav.services.en) },
    { id: "about", label: t(translations.nav.about.kn, translations.nav.about.en) },
    { id: "reviews", label: t(translations.nav.reviews.kn, translations.nav.reviews.en) },
    { id: "booking", label: t(translations.nav.bookService.kn, translations.nav.bookService.en) },
    { id: "contact", label: t(translations.nav.contact.kn, translations.nav.contact.en) },
  ]

  const services = serviceOptions.slice(0, 6).map((service) => ({
    label: language === "kn" ? service.kn : service.en,
    id: "services",
  }))

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <button onClick={() => scrollToSection("home")} className="flex items-center gap-2 mb-4 group">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center"
              >
                <span className="text-navy font-bold text-lg"><img src="./icon-dark-32x32.png" alt="icon-dark-32x32" /></span>
              </motion.div>
              <span className="text-lg font-bold text-gold group-hover:text-gold-light transition-colors">SMART SERVICE</span>
            </button>
            <p className="text-white/70 text-sm mb-4 leading-relaxed">
              {t(
                "ಕರ್ನಾಟಕದಾದ್ಯಂತ ವಿಶ್ವಾಸಾರ್ಹ ಮನೆ ಸೇವೆಗಳು.",
                "Trusted home services all over Karnataka."
              )}
            </p>
            {/* Contact Buttons - Replacing Social Media */}
            <div className="flex gap-3">
              <motion.a
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                href={`tel:${PHONE_NUMBER}`}
                className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all"
              >
                <Phone className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400 hover:bg-green-500 hover:text-white transition-all"
              >
                <MessageCircle className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                href={`mailto:${EMAIL}`}
                className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-navy transition-all"
              >
                <Mail className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">
              {t(translations.footer.quickLinks.kn, translations.footer.quickLinks.en)}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <motion.button
                    whileHover={{ x: 5 }}
                    onClick={() => scrollToSection(link.id)}
                    className="text-white/70 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-4">
              {t(translations.footer.ourServices.kn, translations.footer.ourServices.en)}
            </h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <motion.button
                    whileHover={{ x: 5 }}
                    onClick={() => scrollToSection(service.id)}
                    className="text-white/70 hover:text-gold transition-colors text-sm"
                  >
                    {service.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-4">
              {t(translations.footer.contactInfo.kn, translations.footer.contactInfo.en)}
            </h3>
            <ul className="space-y-3">
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href={`tel:${PHONE_NUMBER}`}
                  className="flex items-center gap-2 text-white/70 hover:text-gold transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 text-gold" />
                  {PHONE_NUMBER}
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/70 hover:text-green-400 transition-colors text-sm"
                >
                  <MessageCircle className="w-4 h-4 text-green-400" />
                  WhatsApp
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-2 text-white/70 hover:text-gold transition-colors text-sm"
                >
                  <Mail className="w-4 h-4 text-gold" />
                  {EMAIL}
                </motion.a>
              </li>
              <li>
                <motion.a
                  whileHover={{ x: 5 }}
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-white/70 hover:text-gold transition-colors text-sm"
                >
                  <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  <span>{ADDRESS}</span>
                </motion.a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-white/60 text-sm">
            {t(translations.footer.copyright.kn, translations.footer.copyright.en)}
          </p>
        </div>
      </div>
    </footer>
  )
}
