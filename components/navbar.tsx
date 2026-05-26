"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Phone, MessageCircle, Globe } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

const WHATSAPP_NUMBER = "919739767666"
const PHONE_NUMBER = "9739767666"

export function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }, [])

  const navItems = [
    { id: "home", label: t(translations.nav.home.kn, translations.nav.home.en) },
    { id: "services", label: t(translations.nav.services.kn, translations.nav.services.en) },
    { id: "about", label: t(translations.nav.about.kn, translations.nav.about.en) },
    { id: "reviews", label: t(translations.nav.reviews.kn, translations.nav.reviews.en) },
    { id: "contact", label: t(translations.nav.contact.kn, translations.nav.contact.en) },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-background/95 backdrop-blur-lg border-b border-navy/10 shadow-lg shadow-navy/5"
        : "bg-background/80 backdrop-blur-sm"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2 group"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center shadow-lg shadow-gold/30"
            >
              <span className="text-navy font-bold text-lg"><img src="./icon-dark-32x32.png" alt="icon-dark-32x32" /></span>
            </motion.div>
            <span className="hidden sm:block text-lg font-bold text-navy group-hover:text-gold transition-colors duration-300">
              SMART SERVICE
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative text-navy/80 hover:text-navy transition-colors text-sm font-medium group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLanguage(language === "kn" ? "en" : "kn")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-navy/20 text-navy hover:bg-navy/5 hover:border-navy/40 transition-all text-sm font-medium"
            >
              <Globe className="w-4 h-4" />
              <span className="hidden sm:inline">{language === "kn" ? "English" : "ಕನ್ನಡ"}</span>
            </motion.button>

            {/* Call Button */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`tel:${PHONE_NUMBER}`}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-navy/20 text-navy hover:bg-navy/5 hover:border-navy/40 transition-all text-sm"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden md:inline">{t(translations.nav.callNow.kn, translations.nav.callNow.en)}</span>
            </motion.a>

            {/* WhatsApp Button */}
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(255, 200, 11, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-gold to-gold-dark text-navy font-semibold shadow-lg shadow-gold/30 transition-all text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </motion.a>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-navy rounded-lg hover:bg-navy/5 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background/98 backdrop-blur-lg border-b border-navy/10"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left text-navy/80 hover:text-navy hover:bg-navy/5 rounded-lg transition-all py-3 px-4 text-base font-medium"
                >
                  {item.label}
                </motion.button>
              ))}
              <div className="pt-3 border-t border-navy/10 flex gap-2">
                <motion.a
                  whileTap={{ scale: 0.95 }}
                  href={`tel:${PHONE_NUMBER}`}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-navy/20 text-navy hover:bg-navy/5 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  {t(translations.nav.callNow.kn, translations.nav.callNow.en)}
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
