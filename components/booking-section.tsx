"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Loader2, CheckCircle, MessageCircle } from "lucide-react"
import emailjs from "@emailjs/browser"
import { useLanguage } from "@/lib/language-context"
import { translations, serviceOptions } from "@/lib/translations"

const WHATSAPP_NUMBER = "919739767666"
const EMAILJS_SERVICE_ID = "service_a51j4yq"
const EMAILJS_TEMPLATE_ID = "template_vm7qkyg"
const EMAILJS_PUBLIC_KEY = "V_a5E9NvbYr1dGy80"

interface FormData {
  name: string
  phone: string
  service: string
  address: string
  message: string
}

export function BookingSection() {
  const { language, t } = useLanguage()
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    service: "",
    address: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      // SEND EMAIL
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          phone: formData.phone,
          service: formData.service,
          address: formData.address,
          message: formData.message,
          to_email: "ravi.balajishetty@gmail.com", // OWNER EMAIL
        },
        EMAILJS_PUBLIC_KEY
      )

      console.log("EMAIL SENT SUCCESSFULLY:", response)

      // Create WhatsApp message
      const selectedService = serviceOptions.find(
        (s) => s.value === formData.service
      )

      const serviceName = selectedService
        ? language === "kn"
          ? selectedService.kn
          : selectedService.en
        : formData.service

      const whatsappMessage = encodeURIComponent(
        `*New Service Request*\n\n` +
        `*Name:* ${formData.name}\n` +
        `*Phone:* ${formData.phone}\n` +
        `*Service:* ${serviceName}\n` +
        `*Address:* ${formData.address}\n` +
        `*Message:* ${formData.message || "No additional message"
        }`
      )

      // Show success
      setIsSuccess(true)

      // Reset form
      setFormData({
        name: "",
        phone: "",
        service: "",
        address: "",
        message: "",
      })

      // Open WhatsApp
      setTimeout(() => {
        window.open(
          `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`,
          "_blank"
        )
      }, 1000)

      // Reset success message
      setTimeout(() => setIsSuccess(false), 5000)
    } catch (error: any) {
      console.error("EMAILJS ERROR:", error)
      const errorText = typeof error === 'object' && error !== null && 'text' in error
        ? error.text
        : "Email sending failed. Please check your EmailJS dashboard settings."
      setSubmitError(errorText)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="booking" className="py-20 lg:py-32 relative overflow-hidden bg-secondary/30">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-navy">
            {t(translations.booking.title.kn, translations.booking.title.en)}
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            {t(translations.booking.subtitle.kn, translations.booking.subtitle.en)}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          {/* Form Card */}
          <div className="relative bg-background border border-navy/10 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl hover:shadow-2xl hover:shadow-gold/10 transition-all">
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center"
                >
                  <CheckCircle className="w-10 h-10 text-green-500" />
                </motion.div>
                <h3 className="text-xl font-bold text-navy mb-2">
                  {t(translations.booking.success.kn, translations.booking.success.en)}
                </h3>
                <p className="text-muted-foreground flex items-center justify-center gap-2">
                  <MessageCircle className="w-5 h-5 text-green-500" />
                  {t("WhatsApp ನಲ್ಲಿ ತೆರೆಯಲಾಗುತ್ತಿದೆ...", "Opening WhatsApp...")}
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.2 }}>
                  <label className="block text-sm font-medium text-navy mb-2">
                    {t(translations.booking.name.kn, translations.booking.name.en)} *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder={t(translations.booking.namePlaceholder.kn, translations.booking.namePlaceholder.en)}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-navy/10 text-navy placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                  />
                </motion.div>

                {/* Phone */}
                <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.2 }}>
                  <label className="block text-sm font-medium text-navy mb-2">
                    {t(translations.booking.phone.kn, translations.booking.phone.en)} *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder={t(translations.booking.phonePlaceholder.kn, translations.booking.phonePlaceholder.en)}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-navy/10 text-navy placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                  />
                </motion.div>

                {/* Service Type */}
                <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.2 }}>
                  <label className="block text-sm font-medium text-navy mb-2">
                    {t(translations.booking.service.kn, translations.booking.service.en)} *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-navy/10 text-navy focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                  >
                    <option value="">
                      {t(translations.booking.servicePlaceholder.kn, translations.booking.servicePlaceholder.en)}
                    </option>
                    {serviceOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {language === "kn" ? option.kn : option.en}
                      </option>
                    ))}
                  </select>
                </motion.div>

                {/* Address */}
                <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.2 }}>
                  <label className="block text-sm font-medium text-navy mb-2">
                    {t(translations.booking.address.kn, translations.booking.address.en)} *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    placeholder={t(translations.booking.addressPlaceholder.kn, translations.booking.addressPlaceholder.en)}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-navy/10 text-navy placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
                  />
                </motion.div>

                {/* Message */}
                <motion.div whileHover={{ scale: 1.01 }} transition={{ duration: 0.2 }}>
                  <label className="block text-sm font-medium text-navy mb-2">
                    {t(translations.booking.message.kn, translations.booking.message.en)}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder={t(translations.booking.messagePlaceholder.kn, translations.booking.messagePlaceholder.en)}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-navy/10 text-navy placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all resize-none"
                  />
                </motion.div>

                {/* Error message */}
                {submitError && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm text-center font-medium"
                  >
                    {t(
                      `ಇಮೇಲ್ ಕಳುಹಿಸಲು ವಿಫಲವಾಗಿದೆ: ${submitError}`,
                      `Email sending failed: ${submitError}`
                    )}
                  </motion.div>
                )}

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 15px 40px rgba(255, 200, 11, 0.4)" }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-gold to-gold-dark text-navy font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-gold/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      {t(translations.booking.submitting.kn, translations.booking.submitting.en)}
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      {t(translations.booking.submit.kn, translations.booking.submit.en)}
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}