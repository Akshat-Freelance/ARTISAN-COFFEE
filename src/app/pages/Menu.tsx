import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Coffee as CoffeeIcon } from "lucide-react";

export function Menu() {
  const [activeCategory, setActiveCategory] = useState("signature");

  const categories = [
    { id: "signature", name: "✨ Signature", emoji: "✨" },
    { id: "coffee", name: "☕ Coffee Classics", emoji: "☕" },
    { id: "iced", name: "🧊 Iced & Cold", emoji: "🧊" },
    { id: "food", name: "🥐 Food", emoji: "🥐" },
  ];

  const menuItems = {
    signature: [
      {
        name: "Cloud Nine Latte",
        description: "Fluffy vanilla latte topped with cotton candy foam",
        price: "$6.50",
        tag: "Bestseller",
        gradient: "from-amber-400 to-orange-400",
      },
      {
        name: "Lavender Dreams",
        description: "Iced lavender latte with edible flowers",
        price: "$7.00",
        tag: "Instagram Fav",
        gradient: "from-orange-400 to-red-400",
      },
      {
        name: "Caramel Cloud",
        description: "Caramel latte with sweet cream foam",
        price: "$6.75",
        tag: "New",
        gradient: "from-yellow-600 to-amber-600",
      },
      {
        name: "Matcha Cloud",
        description: "Premium matcha with vanilla sweet cream",
        price: "$6.50",
        tag: "Popular",
        gradient: "from-green-600 to-teal-600",
      },
      {
        name: "Golden Turmeric",
        description: "Turmeric latte with honey and cinnamon",
        price: "$6.00",
        tag: "Healthy",
        gradient: "from-amber-500 to-yellow-500",
      },
      {
        name: "Hazelnut Heaven",
        description: "Rich hazelnut latte with whipped cream",
        price: "$7.25",
        tag: "Aesthetic",
        gradient: "from-orange-600 to-amber-700",
      },
    ],
    coffee: [
      {
        name: "Classic Espresso",
        description: "Rich, bold double shot",
        price: "$3.50",
        gradient: "from-amber-700 to-orange-800",
      },
      {
        name: "Cappuccino",
        description: "Espresso with velvety microfoam",
        price: "$5.00",
        gradient: "from-amber-600 to-orange-700",
      },
      {
        name: "Flat White",
        description: "Smooth espresso with silky milk",
        price: "$5.25",
        gradient: "from-stone-600 to-amber-600",
      },
      {
        name: "Caramel Macchiato",
        description: "Vanilla latte with caramel drizzle",
        price: "$5.75",
        gradient: "from-amber-500 to-orange-600",
      },
      {
        name: "Mocha",
        description: "Rich chocolate espresso drink",
        price: "$5.50",
        gradient: "from-orange-700 to-red-700",
      },
      {
        name: "Americano",
        description: "Espresso with hot water",
        price: "$4.00",
        gradient: "from-stone-700 to-amber-800",
      },
    ],
    iced: [
      {
        name: "Iced Vanilla Latte",
        description: "Cold brew with vanilla and cream",
        price: "$5.75",
        gradient: "from-amber-400 to-yellow-500",
      },
      {
        name: "Cold Brew Float",
        description: "Cold brew with vanilla ice cream",
        price: "$7.00",
        tag: "Limited",
        gradient: "from-orange-500 to-amber-600",
      },
      {
        name: "Strawberry Refresher",
        description: "Fruity, refreshing pink drink",
        price: "$6.00",
        gradient: "from-pink-500 to-rose-500",
      },
      {
        name: "Iced Caramel Cloud",
        description: "Iced caramel latte with sweet cream",
        price: "$6.25",
        gradient: "from-amber-400 to-orange-500",
      },
      {
        name: "Mango Tango",
        description: "Mango green tea with fruit bits",
        price: "$6.50",
        gradient: "from-orange-400 to-yellow-500",
      },
      {
        name: "Iced Mocha",
        description: "Chocolate espresso over ice",
        price: "$5.75",
        gradient: "from-amber-600 to-orange-700",
      },
    ],
    food: [
      {
        name: "Butter Croissant",
        description: "Buttery, flaky French pastry",
        price: "$4.50",
        gradient: "from-amber-400 to-yellow-600",
      },
      {
        name: "Avocado Toast",
        description: "Smashed avo on sourdough with everything seasoning",
        price: "$9.00",
        tag: "Popular",
        gradient: "from-green-500 to-teal-500",
      },
      {
        name: "Açaí Bowl",
        description: "Topped with granola, fruits, and honey",
        price: "$11.00",
        gradient: "from-purple-500 to-pink-500",
      },
      {
        name: "Breakfast Burrito",
        description: "Eggs, cheese, and your choice of protein",
        price: "$10.00",
        gradient: "from-orange-500 to-red-500",
      },
      {
        name: "Cookie Dough Bites",
        description: "Edible cookie dough chunks",
        price: "$5.00",
        tag: "Sweet",
        gradient: "from-amber-500 to-orange-500",
      },
      {
        name: "Cinnamon Roll",
        description: "Fresh baked with cream cheese frosting",
        price: "$6.50",
        tag: "Aesthetic",
        gradient: "from-amber-600 to-orange-600",
      },
    ],
  };

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Animated coffee beans in background */}
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="fixed w-4 h-5 bg-amber-800 rounded-full opacity-10 pointer-events-none"
            style={{
              left: `${10 + i * 20}%`,
              top: `${10 + i * 15}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}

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
            <Sparkles className="w-5 h-5 text-amber-700" />
            <span className="font-['DM_Sans'] font-semibold text-amber-800">Fresh Daily</span>
          </motion.div>
          <motion.h1
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring" }}
            className="text-6xl md:text-7xl mb-6 font-['Caveat'] bg-gradient-to-r from-amber-900 via-orange-800 to-yellow-800 bg-clip-text text-transparent"
          >
            Menu
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-gray-600 font-['DM_Sans'] max-w-2xl mx-auto"
          >
            Every drink is crafted with love and made to be shared 📸✨
          </motion.p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-4 rounded-full font-['DM_Sans'] font-semibold transition-all shadow-lg ${
                activeCategory === category.id
                  ? "bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white scale-105"
                  : "bg-white text-gray-700 hover:shadow-2xl"
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{ delay: index * 0.05, type: "spring" }}
                  whileHover={{ y: -10, scale: 1.03, rotateY: 5 }}
                  className="group relative"
                >
                  <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 border border-amber-100 h-full relative overflow-hidden">
                    {/* Animated gradient background */}
                    <motion.div
                      animate={{
                        rotate: [0, 360],
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${item.gradient} rounded-full opacity-10 blur-2xl`}
                    />

                    {/* Tag if exists */}
                    {item.tag && (
                      <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.05 + 0.2 }}
                        className="mb-3"
                      >
                        <span className="inline-block bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 px-3 py-1 rounded-full text-sm font-['DM_Sans'] font-semibold">
                          {item.tag}
                        </span>
                      </motion.div>
                    )}

                    <div className="flex justify-between items-start mb-3 relative z-10">
                      <h3 className="text-2xl font-['Caveat'] text-gray-900 flex-1 pr-2">
                        {item.name}
                      </h3>
                      <span className="text-2xl font-['DM_Sans'] font-bold bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-gray-600 font-['DM_Sans'] relative z-10">{item.description}</p>

                    {/* Add to cart button */}
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`mt-4 w-full py-3 rounded-full font-['DM_Sans'] font-semibold bg-gradient-to-r ${item.gradient} text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-lg relative z-10`}
                    >
                      Add to Order
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Special Note */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 max-w-3xl mx-auto"
        >
          <div className="bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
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
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <CoffeeIcon className="w-16 h-16 text-amber-700 mx-auto mb-4" />
              </motion.div>
              <h2 className="text-3xl md:text-4xl mb-4 font-['Caveat'] text-gray-900">
                Dietary Options Available
              </h2>
              <p className="text-lg text-gray-700 font-['DM_Sans'] mb-6">
                We offer oat, almond, and soy milk alternatives. Most items can be made vegan or
                gluten-free. Just ask! 🌱
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {["🌱 Vegan Options", "🌾 Gluten-Free", "🥛 Milk Alternatives"].map((tag, i) => (
                  <motion.span
                    key={i}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, type: "spring" }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="bg-white px-4 py-2 rounded-full text-sm font-['DM_Sans'] font-semibold shadow-lg"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
