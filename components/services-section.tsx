"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import Image from "next/image"

const WHATSAPP_NUMBER = "919739767666"

const serviceImages: Record<string, string> = {
  solar: "/images/solar-service.jpg",
  ups: "/images/ups-service.jpg",
  chimney: "/images/chimney-service.jpg",
  ro: "/images/ro-service.jpg",
  "gas-geyser": "/images/geyser-service.jpg",
  "electric-geyser": "/images/geyser-service.jpg",
  "gas-stove": "/images/gas-stove-service.jpg",
  electrical: "/images/electrical-service.jpg",
}

export function ServicesSection() {
  const { language, t } = useLanguage()

  const handleBookService = () => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })
  }

  const handleWhatsAppInquiry = (serviceName: string) => {
    const message = encodeURIComponent(
      `Hello Smart Service,\n\nI would like to inquire about ${serviceName}.\n\nPlease contact me.`
    )
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank")
  }

  return (
    <section id="services" className="py-20 lg:py-32 relative overflow-hidden bg-secondary/30">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-navy">
            {t(translations.services.title.kn, translations.services.title.en)}
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            {t(translations.services.subtitle.kn, translations.services.subtitle.en)}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {translations.services.items.map((service, index) => {
            const serviceName = language === "kn" ? service.title.kn : service.title.en

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative"
              >
                <div className="relative h-full bg-background rounded-2xl overflow-hidden border border-navy/10 hover:border-gold/50 hover:shadow-2xl hover:shadow-gold/20 transition-all duration-500 flex flex-col">
                  {/* Image */}
                  <div className="relative h-40 overflow-hidden">
                    <Image
                      src={serviceImages[service.id]}
                      alt={serviceName}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-navy mb-2 group-hover:text-gold transition-colors duration-300">
                      {language === "kn" ? service.title.kn : service.title.en}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 flex-grow">
                      {language === "kn" ? service.description.kn : service.description.en}
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-2 mt-auto">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleBookService}
                        className="flex-1 py-2.5 px-3 rounded-lg bg-gradient-to-r from-gold to-gold-dark text-navy text-sm font-semibold shadow-lg shadow-gold/20 hover:shadow-gold/40 transition-all"
                      >
                        {t(translations.services.bookNow.kn, translations.services.bookNow.en)}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1, rotate: 10 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleWhatsAppInquiry(serviceName)}
                        className="p-2.5 rounded-lg border border-green-500/50 text-green-600 hover:bg-green-500 hover:text-white transition-all"
                      >
                        <MessageCircle className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
