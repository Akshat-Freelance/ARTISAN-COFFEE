import { Link } from "react-router";
import { Coffee, Sparkles, Star, TrendingUp, Zap, Heart } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { motion } from "motion/react";

export function Home() {
  const features = [
    {
      icon: Sparkles,
      title: "Insta-Worthy",
      description: "Every corner is designed for the perfect aesthetic shot",
      gradient: "from-amber-500 to-orange-500",
    },
    {
      icon: Coffee,
      title: "Specialty Drinks",
      description: "Unique, creative drinks you won't find anywhere else",
      gradient: "from-orange-600 to-red-600",
    },
    {
      icon: Zap,
      title: "Fast & Fresh",
      description: "Quick service without compromising on quality",
      gradient: "from-yellow-600 to-amber-600",
    },
    {
      icon: Star,
      title: "Vibe Guarantee",
      description: "The perfect ambiance for studying, chilling, or creating",
      gradient: "from-amber-700 to-orange-700",
    },
  ];

  // Floating coffee beans animation
  const beans = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 5,
    duration: 15 + Math.random() * 10,
  }));

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100">
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, 180, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full blur-3xl opacity-40"
          />
          <motion.div
            animate={{
              scale: [1.3, 1, 1.3],
              rotate: [180, 0, 180],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full blur-3xl opacity-40"
          />

          {/* Floating coffee beans */}
          {beans.map((bean) => (
            <motion.div
              key={bean.id}
              className="absolute w-3 h-4 bg-amber-800 rounded-full opacity-20"
              style={{ left: bean.left }}
              animate={{
                y: ["100vh", "-20vh"],
                rotate: [0, 360],
                x: [0, Math.random() * 100 - 50],
              }}
              transition={{
                duration: bean.duration,
                delay: bean.delay,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.3 }}
                className="inline-block bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full mb-6 shadow-xl"
              >
                <span className="font-['DM_Sans'] text-sm bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent font-semibold">
                  ✨ NYC's Most Aesthetic Café
                </span>
              </motion.div>
              <h1 className="text-6xl md:text-8xl mb-6 font-['Caveat'] bg-gradient-to-r from-amber-900 via-orange-800 to-yellow-800 bg-clip-text text-transparent leading-tight">
                Your Daily Dose of Vibes
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-xl md:text-2xl mb-8 text-gray-700 font-['DM_Sans']"
              >
                Where coffee meets creativity and aesthetics meet taste ☕✨
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex gap-4 flex-wrap"
              >
                <Link to="/menu">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(217, 119, 6, 0.3)" }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white px-8 py-4 rounded-full font-['DM_Sans'] font-semibold shadow-2xl"
                  >
                    Explore Menu
                  </motion.button>
                </Link>
                <Link to="/about">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white/90 backdrop-blur-sm border-2 border-amber-700 text-amber-800 px-8 py-4 rounded-full font-['DM_Sans'] font-semibold shadow-xl"
                  >
                    Our Story
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-8 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full blur-3xl opacity-50"
              />
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring" }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1654200828752-0f310924e1b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZXN0aGV0aWMlMjBjYWZlJTIwaW50ZXJpb3IlMjBwbGFudHN8ZW58MXx8fHwxNzc1ODE4MjY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Aesthetic cafe interior"
                  className="relative rounded-3xl shadow-2xl w-full aspect-square object-cover border-4 border-white"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-amber-700 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-amber-700 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.h2
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl mb-6 font-['Caveat'] bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent"
            >
              Why We're Different
            </motion.h2>
            <p className="text-xl text-gray-600 font-['DM_Sans'] max-w-2xl mx-auto">
              It's not just coffee—it's an experience ✨
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, type: "spring" }}
                  whileHover={{ y: -15, scale: 1.05 }}
                  className="group relative"
                >
                  <motion.div
                    whileHover={{ rotate: [0, -5, 5, -5, 0] }}
                    transition={{ duration: 0.5 }}
                    className="bg-gradient-to-br from-white to-amber-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-amber-200 h-full"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-6 shadow-lg`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-2xl mb-3 font-['DM_Sans'] font-semibold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 font-['DM_Sans']">{feature.description}</p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Drinks Section */}
      <section className="py-24 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 relative overflow-hidden">
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-0 right-0 w-96 h-96 bg-orange-300 rounded-full blur-3xl"
        />
        
        <div className="container mx-auto px-4 relative z-10">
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
              <TrendingUp className="w-5 h-5 text-amber-700" />
              <span className="font-['DM_Sans'] font-semibold text-amber-800">Trending Now</span>
            </motion.div>
            <h2 className="text-5xl md:text-6xl mb-6 font-['Caveat'] bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent">
              Signature Creations
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                image: "https://images.unsplash.com/photo-1635847421554-f4af10bc0aa3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwY29mZmVlJTIwYWVzdGhldGljfGVufDF8fHx8MTc3NTgxODI2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                name: "Cloud Nine Latte",
                desc: "Fluffy vanilla latte with cotton candy foam",
                price: "$6.50",
                badge: "☕ Bestseller",
              },
              {
                image: "https://images.unsplash.com/photo-1774529239747-125d7a0bf928?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBjdXAlMjBsYXR0ZSUyMGFydHxlbnwxfHx8fDE3NzU3NDk2OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                name: "Lavender Dreams",
                desc: "Iced lavender latte with edible flowers",
                price: "$7.00",
                badge: "✨ Instagram Fav",
              },
              {
                image: "https://images.unsplash.com/photo-1649777888193-e47833d91521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMGJyb3duJTIwYWVzdGhldGljfGVufDF8fHx8MTc3NTgxODY2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
                name: "Espresso Supreme",
                desc: "Premium espresso from single-origin beans",
                price: "$4.75",
                badge: "🤎 New",
              },
            ].map((drink, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, type: "spring" }}
                whileHover={{ y: -15, rotateY: 5 }}
                className="group relative"
              >
                <div className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
                  <div className="relative overflow-hidden aspect-square">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      transition={{ duration: 0.5 }}
                    >
                      <ImageWithFallback
                        src={drink.image}
                        alt={drink.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <motion.div
                      initial={{ x: -100 }}
                      whileInView={{ x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.3 }}
                      className="absolute top-4 left-4"
                    >
                      <span className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-['DM_Sans'] font-semibold shadow-lg">
                        {drink.badge}
                      </span>
                    </motion.div>
                    {/* Heart icon that appears on hover */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg cursor-pointer"
                    >
                      <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                    </motion.div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.5 }}
                    className="p-6"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-['Caveat'] text-gray-900">
                        {drink.name}
                      </h3>
                      <span className="text-2xl font-['DM_Sans'] font-bold bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent">
                        {drink.price}
                      </span>
                    </div>
                    <p className="text-gray-600 font-['DM_Sans']">{drink.desc}</p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/menu">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(217, 119, 6, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white px-10 py-4 rounded-full font-['DM_Sans'] font-semibold shadow-2xl"
              >
                View Full Menu →
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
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
          <motion.div
            animate={{
              scale: [1.5, 1, 1.5],
              rotate: [360, 180, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Coffee className="w-20 h-20 text-white mx-auto mb-6" />
            </motion.div>
            <h2 className="text-5xl md:text-6xl mb-6 font-['Caveat'] text-white">
              Ready for the Vibes?
            </h2>
            <p className="text-xl md:text-2xl mb-10 text-white/90 font-['DM_Sans'] max-w-2xl mx-auto">
              Come through and experience why we're NYC's go-to spot for coffee and aesthetics
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-amber-800 px-10 py-4 rounded-full font-['DM_Sans'] font-bold shadow-2xl"
                >
                  Find Us
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-['DM_Sans'] font-bold"
              >
                Follow @cafevibes
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
