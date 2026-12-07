
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MessageCircle } from 'lucide-react'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState('')

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setFeedback('')

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Message could not be sent.')
      }

      setFeedback('Thank you! Your message has been sent successfully.')

      setForm({
        name: '',
        email: '',
        subject: '',
        message: ''
      })
    } catch (error) {
      setFeedback(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="bg-[#F5F0E6] min-h-screen page-enter">

      <section className="relative bg-[#171717] text-white text-center py-28 px-6 overflow-hidden">

        <motion.div
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 0.2, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85')"
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10"
        >
          <p className="text-[#C5A15A] text-xs tracking-[5px] uppercase">
            Get In Touch
          </p>

          <h1 className="font-serif text-5xl md:text-7xl mt-6">
            Contact Us
          </h1>

          <p className="text-gray-400 mt-5">
            We would love to hear from you.
          </p>

          <div className="w-20 h-px bg-[#C5A15A] mx-auto mt-9" />
        </motion.div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-20">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-[#A17C3C] text-xs tracking-[4px] uppercase">
            We Are Here For You
          </p>

          <h2 className="font-serif text-4xl md:text-5xl mt-4">
            Send Us A Message
          </h2>

          <p className="text-gray-500 mt-4">
            Have a question? Get in touch with our team.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
        >
          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 md:p-12 shadow-lg space-y-6"
          >

            <div className="grid md:grid-cols-2 gap-6">

              <motion.input
                whileFocus={{ scale: 1.01 }}
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full border border-gray-300 p-4 outline-none focus:border-[#C5A15A] transition duration-300"
              />

              <motion.input
                whileFocus={{ scale: 1.01 }}
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="w-full border border-gray-300 p-4 outline-none focus:border-[#C5A15A] transition duration-300"
              />

            </div>

            <motion.input
              whileFocus={{ scale: 1.01 }}
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject"
              required
              className="w-full border border-gray-300 p-4 outline-none focus:border-[#C5A15A] transition duration-300"
            />

            <motion.textarea
              whileFocus={{ scale: 1.005 }}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
              rows="6"
              required
              className="w-full border border-gray-300 p-4 outline-none focus:border-[#C5A15A] resize-none transition duration-300"
            />

            {feedback && (
              <p className="text-sm text-[#A17C3C]">
                {feedback}
              </p>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="bg-[#171717] text-white px-10 py-4 text-xs tracking-[3px] uppercase transition hover:bg-[#C5A15A] hover:text-black disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </motion.button>

          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid sm:grid-cols-2 gap-6 mt-12"
        >
          <div className="bg-white p-7 text-center">
            <Mail className="mx-auto text-[#A17C3C]" size={28} />
            <h3 className="font-serif text-xl mt-4">Email Support</h3>
            <p className="text-gray-500 text-sm mt-2">
              We are happy to answer your questions.
            </p>
          </div>

          <div className="bg-white p-7 text-center">
            <MessageCircle className="mx-auto text-[#A17C3C]" size={28} />
            <h3 className="font-serif text-xl mt-4">Customer Care</h3>
            <p className="text-gray-500 text-sm mt-2">
              Your shopping experience matters to us.
            </p>
          </div>
        </motion.div>

      </section>
    </main>
  )
}

export default Contact
