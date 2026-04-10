import { Link } from "react-router";
import { Coffee } from "lucide-react";
import { motion } from "motion/react";

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-400 rounded-full blur-3xl opacity-40"
        />
        <motion.div
          animate={{
            scale: [1.3, 1, 1.3],
            rotate: [180, 0, 180],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-400 rounded-full blur-3xl opacity-40"
        />
      </div>

      <div className="text-center px-4 relative z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="inline-block bg-gradient-to-br from-amber-600 to-orange-600 p-8 rounded-full mb-8 shadow-2xl"
          >
            <Coffee className="w-24 h-24 text-white" />
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-8xl md:text-9xl mb-4 font-['Caveat'] bg-gradient-to-r from-amber-900 to-orange-800 bg-clip-text text-transparent"
        >
          404
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl md:text-4xl mb-4 font-['Caveat'] text-gray-900"
        >
          Lost in the Vibes?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl text-gray-600 mb-8 font-['DM_Sans']"
        >
          This page doesn't exist, but our coffee does! ☕✨
        </motion.p>
        <Link to="/">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(217, 119, 6, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 text-white px-10 py-4 rounded-full font-['DM_Sans'] font-bold shadow-2xl"
          >
            Back to Home
          </motion.button>
        </Link>
      </div>
    </div>
  );
}