'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    title: 'E-Commerce Platform',
    category: 'E-Commerce',
    description: 'A modern online store with seamless checkout and inventory management.',
    image: '/projects/ecommerce.jpg',
    tags: ['Next.js', 'Stripe', 'Tailwind'],
    gradient: 'from-blue-600 to-cyan-600',
  },
  {
    title: 'SaaS Dashboard',
    category: 'SaaS',
    description: 'Intuitive analytics dashboard with real-time data visualization.',
    image: '/projects/saas.jpg',
    tags: ['React', 'TypeScript', 'Chart.js'],
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    title: 'Portfolio Website',
    category: 'Portfolio',
    description: 'Stunning portfolio showcasing creative work with smooth animations.',
    image: '/projects/portfolio.jpg',
    tags: ['Next.js', 'Framer Motion', 'GSAP'],
    gradient: 'from-orange-600 to-red-600',
  },
  {
    title: 'Healthcare App',
    category: 'Healthcare',
    description: 'Patient management system with appointment scheduling and records.',
    image: '/projects/healthcare.jpg',
    tags: ['Next.js', 'PostgreSQL', 'Prisma'],
    gradient: 'from-green-600 to-teal-600',
  },
  {
    title: 'Real Estate Platform',
    category: 'Real Estate',
    description: 'Property listing website with advanced search and filtering.',
    image: '/projects/realestate.jpg',
    tags: ['Next.js', 'Mapbox', 'MongoDB'],
    gradient: 'from-yellow-600 to-orange-600',
  },
  {
    title: 'Food Delivery App',
    category: 'Food & Beverage',
    description: 'Restaurant ordering platform with real-time order tracking.',
    image: '/projects/food.jpg',
    tags: ['React Native', 'Node.js', 'Socket.io'],
    gradient: 'from-red-600 to-pink-600',
  },
];

export default function WorkSection() {
  return (
    <section id="work" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-purple-400 font-semibold text-sm uppercase tracking-wider">
              Our Work
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Projects That
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Speak For Themselves
              </span>
            </h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Explore our portfolio of successful projects that have helped businesses grow and thrive online.
            </p>
          </motion.div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative h-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300">
                {/* Image Placeholder */}
                <div className={`relative h-64 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white/80 text-6xl font-bold opacity-20">
                      {project.title.charAt(0)}
                    </div>
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-8">
                    <button className="bg-white text-black px-6 py-2 rounded-full font-semibold flex items-center space-x-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <span>View Project</span>
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="text-sm text-purple-400 font-semibold mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-white/60 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-white/5 text-white/70 px-3 py-1 rounded-full border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
          >
            <span>Start Your Project</span>
            <ExternalLink className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
