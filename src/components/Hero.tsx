import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="min-h-[70vh] flex items-center justify-center bg-white">
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <motion.h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Empowering Women To Build A Better Future
        </motion.h1>

        <motion.p className="text-gray-600 mb-6 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Creating opportunities for education, leadership, growth, and community support.
        </motion.p>

        <motion.div className="flex flex-col sm:flex-row gap-3 justify-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          <a href="#join-us" className="bg-emerald-600 text-white px-5 py-3 rounded-md">Become a Volunteer</a>
          <a href="#about" className="border border-gray-200 text-gray-800 px-5 py-3 rounded-md">Learn More</a>
        </motion.div>

        <motion.div className="mt-6"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          whileHover={{ scale: 1.02 }}
        >
          <motion.img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=900&q=80" alt="Women collaborating and learning" className="mx-auto rounded-md shadow-sm w-full max-w-lg object-cover" 
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </section>
  );
}