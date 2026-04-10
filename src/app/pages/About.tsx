import { Heart, Users, Sparkles, Leaf, Award, Coffee } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { motion } from "motion/react";

export function About() {
  const values = [
    {
      icon: Sparkles,
      title: "Aesthetic First",
      description: "Every detail is designed to be Instagram-worthy and create the perfect vibe.",
      gradient: "from-amber-500 to-orange-500",
    },
    {
      icon: Heart,
      title: "Made with Love",
      description: "We pour our heart into every drink and treat our customers like family.",
      gradient: "from-orange-600 to-red-600",
    },
    {
      icon: Leaf,
      title: "Sustainable",
      description: "Eco-friendly packaging and ethically sourced ingredients are our priority.",
      gradient: "from-green-600 to-teal-600",
    },
    {
      icon: Award,
      title: "Quality Over Everything",
      description: "Premium ingredients, skilled baristas, and attention to detail always.",
      gradient: "from-amber-700 to-orange-700",
    },
  ];

  const team = [
    {
      name: "Maya Chen",
      role: "Founder & Creative Director",
      emoji: "✨",
      color: "from-amber-500 to-orange-500",
    },
    {
      name: "Alex Rivera",
      role: "Head Barista",
      emoji: "☕",
      color: "from-orange-600 to-red-600",
    },
    {
      name: "Jordan Kim",
      role: "Pastry Chef",
      emoji: "🥐",
      color: "from-yellow-600 to-amber-600",
    },
    {
      name: "Sam Taylor",
      role: "Social Media Manager",
      emoji: "📸",
      color: "from-amber-700 to-orange-700",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100">
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
            }}
            className="absolute top-20 left-20 w-96 h-96 bg-orange-400 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.3, 1, 1.3],
              opacity: [0.5, 0.3, 0.5],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
            }}
            className="absolute bottom-20 right-20 w-96 h-96 bg-amber-400 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full mb-6 shadow-xl"
            >
              <Heart className="w-5 h-5 text-amber-700" />
              <span className="font-['DM_Sans'] font-semibold text-amber-800">Our Story</span>
            </motion.div>
            <motion.h1
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring" }}
              className="text-6xl md:text-7xl mb-6 font-['Caveat'] bg-gradient-to-r from-amber-900 via-orange-800 to-yellow-800 bg-clip-text text-transparent"
            >
              About Café Vibes
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-gray-700 font-['DM_Sans'] max-w-3xl mx-auto"
            >
              Where Gen Z culture meets artisan coffee ✨
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring" }}
              className="relative"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full blur-3xl opacity-30"
              />
              <motion.div
                whileHover={{ scale: 1.05, rotate: -3 }}
                transition={{ type: "spring" }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1654200828752-0f310924e1b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZXN0aGV0aWMlMjBjYWZlJTIwaW50ZXJpb3IlMjBwbGFudHN8ZW58MXx8fHwxNzc1ODE4MjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Aesthetic cafe interior"
                  className="relative rounded-3xl shadow-2xl w-full aspect-square object-cover border-4 border-white"
                />
              </motion.div>
            </motion.div>

            <div className="space-y-6">
              {[
                {
                  title: "The Vibe Started in 2020",
                  text: "Founded by Maya Chen during the pandemic, Café Vibes was born from a simple idea: coffee should be an experience, not just a beverage. Maya wanted to create a space where aesthetics, quality, and community come together.",
                },
                {
                  title: "",
                  text: "What started as a pop-up with unique, colorful drinks quickly became a Gen Z sensation. We went viral for our cloud lattes and haven't looked back since. Today, we're proud to be NYC's most Instagram-worthy café while serving seriously good coffee.",
                },
                {
                  title: "",
                  text: "Our mission? To make every visit feel like main character energy ✨",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                >
                  {item.title && (
                    <h2 className="text-4xl md:text-5xl font-['Caveat'] bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent mb-4">
                      {item.title}
                    </h2>
                  )}
                  <p className="text-lg text-gray-700 font-['DM_Sans']">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl mb-6 font-['Caveat'] bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent">
              What We Stand For
            </h2>
            <p className="text-xl text-gray-600 font-['DM_Sans']">Our core values that guide everything we do</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, rotateY: -20 }}
                  whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, type: "spring" }}
                  whileHover={{ y: -15, scale: 1.05 }}
                  className="group"
                >
                  <div className="bg-gradient-to-br from-white to-amber-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-amber-100 h-full">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${value.gradient} mb-6 shadow-lg`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-2xl mb-3 font-['DM_Sans'] font-semibold text-gray-900">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 font-['DM_Sans']">{value.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring" }}
              className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full mb-6 shadow-xl"
            >
              <Users className="w-5 h-5 text-amber-700" />
              <span className="font-['DM_Sans'] font-semibold text-amber-800">Meet the Squad</span>
            </motion.div>
            <h2 className="text-5xl md:text-6xl mb-6 font-['Caveat'] bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent">
              The Dream Team
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, type: "spring" }}
                whileHover={{ y: -15, rotate: [0, -5, 5, 0] }}
                className="group"
              >
                <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 text-center border border-amber-100">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                    className={`w-24 h-24 bg-gradient-to-br ${member.color} rounded-full mx-auto mb-6 flex items-center justify-center text-4xl shadow-xl`}
                  >
                    {member.emoji}
                  </motion.div>
                  <h3 className="text-2xl mb-2 font-['DM_Sans'] font-semibold text-gray-900">
                    {member.name}
                  </h3>
                  <p className="text-amber-700 font-['DM_Sans'] font-medium">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-700 via-orange-700 to-yellow-700">
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            {[
              { number: "50K+", label: "Instagram Followers" },
              { number: "1000+", label: "Daily Customers" },
              { number: "100+", label: "Unique Drinks" },
              { number: "4.9★", label: "Average Rating" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                whileHover={{ scale: 1.1, y: -10 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, delay: index * 0.2, repeat: Infinity }}
                  className="text-5xl md:text-6xl font-['Caveat'] mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-lg font-['DM_Sans'] text-white/90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 rounded-3xl p-12 text-center relative overflow-hidden">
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
                <div className="absolute top-0 left-0 w-40 h-40 bg-orange-400 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-amber-400 rounded-full blur-3xl" />
              </motion.div>
              <div className="relative z-10">
                <motion.div
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Coffee className="w-16 h-16 mx-auto mb-6 text-amber-800" />
                </motion.div>
                <h2 className="text-4xl md:text-5xl mb-6 font-['Caveat'] text-gray-900">
                  Join the Café Vibes Fam
                </h2>
                <p className="text-xl text-gray-700 font-['DM_Sans'] mb-8">
                  Follow us on Instagram @cafevibes for daily aesthetic content, new drink drops, and
                  exclusive offers!
                </p>
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(217, 119, 6, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white px-10 py-4 rounded-full font-['DM_Sans'] font-bold shadow-2xl"
                >
                  Follow Us 🤎
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
