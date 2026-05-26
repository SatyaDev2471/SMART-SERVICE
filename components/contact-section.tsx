"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

const WHATSAPP_NUMBER = "919739767666"
const PHONE_NUMBER_1 = "9739767666"
const PHONE_NUMBER_2 = "9448430667"
const EMAIL = "ravi.balajishetty@gmail.com"
const ADDRESS = "#169/2, 1st Main, Taralabalu Badavane, Davagere - 577005"
const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/DEQoSKzJiqiDrmNy6"

export function ContactSection() {
  const { t } = useLanguage()

  const contactItems = [
    {
      icon: MapPin,
      label: t(translations.contact.address.kn, translations.contact.address.en),
      value: ADDRESS,
      href: GOOGLE_MAPS_LINK,
      target: "_blank",
    },
    {
      icon: Phone,
      label: t(translations.contact.phone.kn, translations.contact.phone.en),
      value: `${PHONE_NUMBER_1}, ${PHONE_NUMBER_2}`,
      href: `tel:${PHONE_NUMBER_1}`,
    },
    {
      icon: Mail,
      label: t(translations.contact.email.kn, translations.contact.email.en),
      value: EMAIL,
      href: `mailto:${EMAIL}`,
    },
    {
      icon: MessageCircle,
      label: t(translations.contact.whatsapp.kn, translations.contact.whatsapp.en),
      value: PHONE_NUMBER_1,
      href: `https://wa.me/${WHATSAPP_NUMBER}`,
      target: "_blank",
    },
  ]

  return (
    <section id="contact" className="py-20 lg:py-32 relative overflow-hidden bg-background">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-navy">
            {t(translations.contact.title.kn, translations.contact.title.en)}
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            {t(translations.contact.subtitle.kn, translations.contact.subtitle.en)}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {contactItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 10, scale: 1.02 }}
              >
                <a
                  href={item.href}
                  target={item.target}
                  rel={item.target === "_blank" ? "noopener noreferrer" : undefined}
                  className="flex items-start gap-4 p-5 rounded-2xl bg-secondary/50 border border-navy/10 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/10 transition-all group"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center flex-shrink-0 group-hover:from-gold/30 group-hover:to-gold/10 transition-all"
                  >
                    <item.icon className="w-6 h-6 text-gold" />
                  </motion.div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                    <p className="text-navy font-medium group-hover:text-gold transition-colors">
                      {item.value}
                    </p>
                  </div>
                </a>
              </motion.div>
            ))}
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="h-[400px] lg:h-full min-h-[400px] rounded-3xl overflow-hidden border border-navy/10 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/10 transition-all"
          >
            <a
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full h-full relative group"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3863.478553097706!2d75.92088737507756!3d14.464722386009516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bba2530c9c8e8d5%3A0x4b4a1c3c8d8e8f8!2sTaralabalu%20Badavane%2C%20Davanagere%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="transition-all duration-500"
              />
              <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/10 transition-colors flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  className="bg-gold text-navy px-6 py-3 rounded-full font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  {t("ನಕ್ಷೆ ತೆರೆಯಿರಿ", "Open in Maps")}
                </motion.div>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
