"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { translations, reviewsData } from "@/lib/translations"

export function ReviewsSection() {
  const { language, t } = useLanguage()
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviewsData.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="reviews" className="py-20 lg:py-32 relative overflow-hidden bg-secondary/30">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-navy">
            {t(translations.reviews.title.kn, translations.reviews.title.en)}
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            {t(translations.reviews.subtitle.kn, translations.reviews.subtitle.en)}
          </p>
        </motion.div>

        {/* Featured Review Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto mb-12"
        >
          <div className="relative bg-background border border-navy/10 rounded-3xl p-8 sm:p-10 shadow-xl">
            <Quote className="absolute top-6 left-6 w-12 h-12 text-gold/30" />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Star
                        className={`w-6 h-6 ${
                          i < reviewsData[currentIndex].rating
                            ? "text-gold fill-gold"
                            : "text-gold/30"
                        }`}
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-lg sm:text-xl text-navy text-center mb-6 leading-relaxed">
                  &quot;{language === "kn"
                    ? reviewsData[currentIndex].review.kn
                    : reviewsData[currentIndex].review.en}&quot;
                </p>

                {/* Reviewer Info */}
                <div className="text-center">
                  <p className="font-bold text-navy text-lg">
                    {language === "kn"
                      ? reviewsData[currentIndex].name.kn
                      : reviewsData[currentIndex].name.en}
                  </p>
                  <p className="text-gold text-sm font-medium">
                    {language === "kn"
                      ? reviewsData[currentIndex].service.kn
                      : reviewsData[currentIndex].service.en}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {reviewsData.map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-gold w-8"
                      : "bg-navy/20 w-2 hover:bg-navy/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Review Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {reviewsData.slice(0, 3).map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-background border border-navy/10 rounded-2xl p-6 hover:border-gold/30 hover:shadow-xl hover:shadow-gold/10 transition-all"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating ? "text-gold fill-gold" : "text-gold/30"
                    }`}
                  />
                ))}
              </div>

              {/* Review */}
              <p className="text-navy/80 text-sm mb-4 line-clamp-3">
                &quot;{language === "kn" ? review.review.kn : review.review.en}&quot;
              </p>

              {/* Author */}
              <div>
                <p className="font-semibold text-navy">
                  {language === "kn" ? review.name.kn : review.name.en}
                </p>
                <p className="text-gold text-xs font-medium">
                  {language === "kn" ? review.service.kn : review.service.en}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
