import { useState } from 'react'
import emailjs from '@emailjs/browser'

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
}

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [toast, setToast] = useState(null)

  const showToast = (type, message) => {
    setToast({ type, message })
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev))
    }, 4000)
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your message.'
    }

    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSubmitting) return

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setSubmitted(false)
      setSubmitError('')
      return
    }

    const serviceId = 'service_9eztqyp'
    const templateId = 'template_r6w4yh2'
    const publicKey = 'MnsSQdJGPz5_-4NZ-'

    setErrors({})
    setSubmitted(false)
    setSubmitError('')
    setIsSubmitting(true)

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          title: `Message from ${formData.name.trim()}`,
          time: new Date().toLocaleString(),
        },
        publicKey
      )
      setSubmitted(true)
      setFormData(INITIAL_FORM)
      showToast('success', 'Thank you! Your message has been sent.')
    } catch (err) {
      const apiError =
        err?.text ||
        err?.message ||
        'Failed to send your message. Please try again later.'
      setSubmitError(apiError)
      showToast('error', apiError)
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass = (field) =>
    `w-full px-4 py-2.5 rounded-lg bg-[#FDFBF7] border text-[#3E2723] placeholder-[#A18E7C] focus:outline-none focus:ring-2 transition-colors ${
      errors[field]
        ? 'border-red-500 focus:ring-red-300'
        : 'border-[#D8CFC2] focus:border-[#1B3B2B] focus:ring-[#1B3B2B]/20'
    }`

  return (
    <div className="py-14 sm:py-20 bg-[#FDFBF7]">
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg text-sm font-medium transition-all ${
            toast.type === 'success'
              ? 'bg-[#1B3B2B] text-[#FDFBF7]'
              : 'bg-red-600 text-white'
          }`}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Close notification"
            className="opacity-80 hover:opacity-100 font-bold leading-none"
          >
            ✕
          </button>
        </div>
      )}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8B5E3C]">
            Get In Touch
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B3B2B] mt-2 mb-3">
            Contact Us
          </h1>
          <p className="text-[#5C3A21] text-sm sm:text-base">
            Have a question about our menu, private dining, or reservations? Send us a
            message and we will get back to you soon.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Restaurant Info */}
          <div className="order-2 lg:order-1 bg-[#1B3B2B] text-[#FDFBF7] rounded-2xl p-8 space-y-6 h-fit shadow-md">
            <div>
              <h2 className="font-serif text-2xl font-semibold mb-2">
                Visit Olive &amp; Oak
              </h2>
              <p className="text-[#D8CFC2] text-sm">
                We look forward to welcoming you.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <h3 className="font-semibold text-[#F5EFE6] uppercase tracking-wider text-xs mb-1">
                  Address
                </h3>
                <p className="text-[#D8CFC2]">
                  248 Maplewood Avenue
                  <br />
                  Portland, OR 97205
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#F5EFE6] uppercase tracking-wider text-xs mb-1">
                  Phone
                </h3>
                <p className="text-[#D8CFC2]">(503) 555-0194</p>
              </div>

              <div>
                <h3 className="font-semibold text-[#F5EFE6] uppercase tracking-wider text-xs mb-1">
                  Email
                </h3>
                <p className="text-[#D8CFC2]">hello@oliveandoak.com</p>
              </div>

              <div>
                <h3 className="font-semibold text-[#F5EFE6] uppercase tracking-wider text-xs mb-1">
                  Opening Hours
                </h3>
                <ul className="text-[#D8CFC2] space-y-1">
                  <li>Tue – Thu: 11:30 AM – 9:30 PM</li>
                  <li>Fri – Sat: 11:30 AM – 10:30 PM</li>
                  <li>Sunday: 10:00 AM – 8:30 PM</li>
                  <li>Monday: Closed</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="order-1 lg:order-2 lg:col-span-2 bg-[#F5EFE6] rounded-2xl p-6 sm:p-10 border border-[#E8DFD3] shadow-sm">
            {submitted && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-lg bg-[#1B3B2B] text-[#FDFBF7] text-sm font-medium"
              >
                Thank you for reaching out! Your message has been received and our team
                will respond shortly.
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium"
              >
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[#3E2723] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={inputClass('name')}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[#3E2723] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass('email')}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-[#3E2723] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  className={inputClass('message')}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#1B3B2B] hover:bg-[#2D5A43] disabled:opacity-60 disabled:cursor-not-allowed text-[#FDFBF7] font-medium text-sm transition-colors duration-200 shadow-sm cursor-pointer"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

