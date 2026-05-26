"use client"

import { motion } from "framer-motion"
import { Phone, MessageCircle, Star, ArrowDown, Shield, Clock, Award } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import Image from "next/image"

const WHATSAPP_NUMBER = "919739767666"
const PHONE_NUMBER = "9739767666"

export function HeroSection() {
  const { t } = useLanguage()

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Smart Service Team"
          fill
          className="object-cover opacity-10"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-secondary/50" />
      </div>

      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-20 right-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-96 h-96 bg-navy/5 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-32">
        <div className="text-center">
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/10 mb-6"
          >
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span className="text-navy text-sm font-medium">
              {t(translations.hero.tagline.kn, translations.hero.tagline.en)}
            </span>
            <Star className="w-4 h-4 text-gold fill-gold" />
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4"
          >
            <span className="text-navy">
              {t(translations.hero.title.kn, translations.hero.title.en)}
            </span>
          </motion.h1>

          {/* Services Line */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-gold font-semibold mb-4"
          >
            {t(translations.hero.subtitle.kn, translations.hero.subtitle.en)}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-8"
          >
            {t(translations.hero.description.kn, translations.hero.description.en)}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-12"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 15px 40px rgba(255, 200, 11, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("booking")}
              className="group px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-gradient-to-r from-gold to-gold-dark text-navy font-bold text-base sm:text-lg shadow-xl shadow-gold/30 transition-all"
            >
              {t(translations.hero.bookService.kn, translations.hero.bookService.en)}
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-4 rounded-full border-2 border-green-500 text-green-600 font-semibold hover:bg-green-500 hover:text-white transition-all text-sm sm:text-base"
            >
              <MessageCircle className="w-5 h-5" />
              {t(translations.hero.whatsappNow.kn, translations.hero.whatsappNow.en)}
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`tel:${PHONE_NUMBER}`}
              className="flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-4 rounded-full border-2 border-navy/30 text-navy font-semibold hover:bg-navy hover:text-white transition-all text-sm sm:text-base"
            >
              <Phone className="w-5 h-5" />
              {t(translations.hero.callNow.kn, translations.hero.callNow.en)}
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto"
          >
            {[
              { value: "5000+", label: t("ಗ್ರಾಹಕರು", "Customers"), icon: Shield },
              { value: "25+", label: t("ವರ್ಷಗಳು", "Years"), icon: Award },
              { value: "8+", label: t("ಸೇವೆಗಳು", "Services"), icon: Clock },
            ].map((stat, index) => (
              <motion.div 
                key={index} 
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-4 rounded-2xl bg-secondary/50 border border-navy/10 hover:border-gold/30 transition-all"
              >
                <stat.icon className="w-6 h-6 text-gold mx-auto mb-2" />
                <div className="text-2xl sm:text-3xl font-bold text-navy">{stat.value}</div>
                <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.button
            onClick={() => scrollToSection("services")}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-navy/50 hover:text-gold transition-colors"
          >
            <ArrowDown className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
