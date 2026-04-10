import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Instagram, Send } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { toast } from "sonner";
import { motion } from "motion/react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll reply ASAP 🤎");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      info: "123 Aesthetic Street, Brooklyn, NY 11201",
      gradient: "from-amber-500 to-orange-500",
    },
    {
      icon: Phone,
      title: "Call Us",
      info: "(555) CAFE-VIB",
      gradient: "from-orange-600 to-red-600",
    },
    {
      icon: Mail,
      title: "Email Us",
      info: "hello@cafevibes.com",
      gradient: "from-yellow-600 to-amber-600",
    },
    {
      icon: Clock,
      title: "Hours",
      info: "Mon-Sun: 7AM - 9PM",
      gradient: "from-amber-700 to-orange-700",
    },
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full mb-6 shadow-xl"
          >
            <Send className="w-5 h-5 text-amber-700" />
            <span className="font-['DM_Sans'] font-semibold text-amber-800">Let's Connect</span>
          </motion.div>
          <motion.h1
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring" }}
            className="text-6xl md:text-7xl mb-6 font-['Caveat'] bg-gradient-to-r from-amber-900 via-orange-800 to-yellow-800 bg-clip-text text-transparent"
          >
            Get in Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-gray-600 font-['DM_Sans'] max-w-2xl mx-auto"
          >
            Questions? Feedback? Just want to say hi? We'd love to hear from you! 🤎
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Contact Info & Image */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="relative"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full blur-3xl opacity-30"
              />
              <motion.div
                whileHover={{ scale: 1.05, rotate: -2 }}
                transition={{ type: "spring" }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1767732478770-f9ce901b9cc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYWZlJTIwbmVvbiUyMHNpZ258ZW58MXx8fHwxNzc1ODE4MjY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Modern cafe neon sign"
                  className="relative rounded-3xl shadow-2xl w-full aspect-video object-cover border-4 border-white"
                />
              </motion.div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30, rotateY: -20 }}
                    animate={{ opacity: 1, y: 0, rotateY: 0 }}
                    transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                    whileHover={{ y: -8, scale: 1.05 }}
                    className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all border border-amber-100"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${item.gradient} mb-4 shadow-lg`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <h3 className="text-lg font-['DM_Sans'] font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 font-['DM_Sans'] text-sm">{item.info}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, type: "spring" }}
              className="bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 rounded-3xl p-8 text-center relative overflow-hidden"
            >
              <motion.div
                animate={{
                  rotate: 360,
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                }}
                className="absolute inset-0 opacity-20"
              >
                <div className="absolute top-0 left-0 w-32 h-32 bg-orange-400 rounded-full blur-2xl" />
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-amber-400 rounded-full blur-2xl" />
              </motion.div>
              <div className="relative z-10">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Instagram className="w-12 h-12 mx-auto mb-4 text-amber-800" />
                </motion.div>
                <h3 className="text-2xl font-['Caveat'] text-gray-900 mb-2">
                  Follow the Vibes
                </h3>
                <p className="text-gray-700 font-['DM_Sans'] mb-4">
                  Join 50K+ followers for daily aesthetic content
                </p>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(217, 119, 6, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white px-8 py-3 rounded-full font-['DM_Sans'] font-semibold shadow-xl"
                >
                  @cafevibes
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, type: "spring" }}
            className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-amber-100"
          >
            <h2 className="text-4xl mb-2 font-['Caveat'] bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent">
              Send a Message
            </h2>
            <p className="text-gray-600 font-['DM_Sans'] mb-8">
              We usually respond within 24 hours ⚡
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <label htmlFor="name" className="block text-gray-900 font-['DM_Sans'] font-semibold mb-2">
                  Your Name
                </label>
                <motion.input
                  whileFocus={{ scale: 1.02, boxShadow: "0 0 0 3px rgba(251, 191, 36, 0.2)" }}
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="w-full px-6 py-4 border-2 border-amber-200 rounded-2xl focus:outline-none focus:border-amber-500 transition-all font-['DM_Sans']"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                <label htmlFor="email" className="block text-gray-900 font-['DM_Sans'] font-semibold mb-2">
                  Email Address
                </label>
                <motion.input
                  whileFocus={{ scale: 1.02, boxShadow: "0 0 0 3px rgba(251, 191, 36, 0.2)" }}
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="w-full px-6 py-4 border-2 border-amber-200 rounded-2xl focus:outline-none focus:border-amber-500 transition-all font-['DM_Sans']"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                <label htmlFor="message" className="block text-gray-900 font-['DM_Sans'] font-semibold mb-2">
                  Message
                </label>
                <motion.textarea
                  whileFocus={{ scale: 1.02, boxShadow: "0 0 0 3px rgba(251, 191, 36, 0.2)" }}
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="Tell us what's on your mind..."
                  className="w-full px-6 py-4 border-2 border-amber-200 rounded-2xl focus:outline-none focus:border-amber-500 transition-all font-['DM_Sans'] resize-none"
                />
              </motion.div>

              <motion.button
                type="submit"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                whileHover={{ scale: 1.02, boxShadow: "0 10px 40px rgba(217, 119, 6, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white px-8 py-4 rounded-full font-['DM_Sans'] font-bold shadow-2xl hover:shadow-3xl transition-all"
              >
                Send Message ✨
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 max-w-7xl mx-auto"
        >
          <div className="bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 rounded-3xl p-2">
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="bg-white rounded-2xl h-96 flex items-center justify-center"
            >
              <div className="text-center">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <MapPin className="w-16 h-16 text-amber-600 mx-auto mb-4" />
                </motion.div>
                <p className="text-gray-600 font-['DM_Sans'] text-lg">
                  Interactive Map Integration
                </p>
                <p className="text-gray-500 font-['DM_Sans'] text-sm mt-2">
                  123 Aesthetic Street, Brooklyn, NY 11201
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Event Inquiry */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-20 max-w-4xl mx-auto"
        >
          <div className="relative overflow-hidden bg-gradient-to-r from-amber-700 via-orange-700 to-yellow-700 rounded-3xl p-12 text-center text-white">
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                rotate: [0, 180, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
              }}
              className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
            />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl mb-4 font-['Caveat']">
                Host Your Event With Us
              </h2>
              <p className="text-xl text-white/90 font-['DM_Sans'] mb-8 max-w-2xl mx-auto">
                Perfect for birthdays, meet-ups, content creation sessions, or small gatherings.
                Let's make it aesthetic! 📸
              </p>
              <motion.a
                href="mailto:hello@cafevibes.com"
                whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(255, 255, 255, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-white text-amber-800 px-10 py-4 rounded-full font-['DM_Sans'] font-bold shadow-2xl"
              >
                Inquire About Events
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
