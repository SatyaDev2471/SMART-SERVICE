"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { CheckCircle, Users, Wrench, Clock } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const increment = target / steps
      let current = 0

      const timer = setInterval(() => {
        current += increment
        if (current >= target) {
          setCount(target)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)

      return () => clearInterval(timer)
    }
  }, [isInView, target])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export function AboutSection() {
  const { language, t } = useLanguage()

  const features = translations.about.features.map((feature) => ({
    label: language === "kn" ? feature.kn : feature.en,
  }))

  const stats = [
    {
      icon: Users,
      value: 5000,
      suffix: "+",
      label: t(translations.about.stats.customers.kn, translations.about.stats.customers.en),
    },
    {
      icon: Wrench,
      value: 15000,
      suffix: "+",
      label: t(translations.about.stats.services.kn, translations.about.stats.services.en),
    },
    {
      icon: Clock,
      value: 25,
      suffix: "+",
      label: t(translations.about.stats.years.kn, translations.about.stats.years.en),
    },
  ]

  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden bg-background">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-navy">
              {t(translations.about.title.kn, translations.about.title.en)}
            </h2>
            <p className="text-xl text-gold font-semibold mb-4">
              {t(translations.about.subtitle.kn, translations.about.subtitle.en)}
            </p>
            <p className="text-muted-foreground text-base sm:text-lg mb-8 leading-relaxed">
              {t(translations.about.description.kn, translations.about.description.en)}
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 group"
                >
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="w-8 h-8 rounded-lg bg-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/30 transition-colors"
                  >
                    <CheckCircle className="w-5 h-5 text-gold" />
                  </motion.div>
                  <span className="text-navy font-medium group-hover:text-gold transition-colors">{feature.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ scale: 1.03, x: 10 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-gold/10 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative bg-secondary/50 border border-navy/10 rounded-2xl p-6 flex items-center gap-6 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/10 transition-all">
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 rounded-xl bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center flex-shrink-0"
                  >
                    <stat.icon className="w-8 h-8 text-gold" />
                  </motion.div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-bold text-navy">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
