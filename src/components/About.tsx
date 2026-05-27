import { BookOpen, Sparkles, Users } from 'lucide-react';

const cards = [
  {
    icon: BookOpen,
    title: 'Education Support',
    description: 'Scholarships, learning resources, and mentorship for students.'
  },
  {
    icon: Sparkles,
    title: 'Women Empowerment',
    description: 'Leadership workshops and skill-building programs.'
  },
  {
    icon: Users,
    title: 'Community Growth',
    description: 'Building support networks for connection and collaboration.'
  }
];

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold text-emerald-600 uppercase mb-2">About Us</h2>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Dedicated to breaking barriers and building futures</h3>
          <p className="text-gray-600">Our mission is to create an inclusive environment where every woman has the resources and support to thrive and lead.</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div key={index} className="p-6 border rounded-lg shadow-sm bg-white"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.45 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-12 h-12 rounded-md bg-emerald-50 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-emerald-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{card.title}</h4>
                <p className="text-gray-600 text-sm">{card.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}