'use client';

import { motion } from 'framer-motion';
import { Code2, Smartphone, ShoppingCart, Palette, Rocket, Zap } from 'lucide-react';

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Custom websites built with cutting-edge technologies for optimal performance and scalability.',
    features: ['Next.js & React', 'TypeScript', 'API Integration', 'SEO Optimized'],
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    description: 'Responsive designs that look stunning on every device, from smartphones to desktops.',
    features: ['Responsive Layout', 'Touch Optimized', 'Fast Loading', 'Cross-Browser'],
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    description: 'High-converting online stores with seamless checkout experiences and payment integration.',
    features: ['Shopping Cart', 'Payment Gateway', 'Inventory Management', 'Analytics'],
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces designed to engage users and drive conversions.',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
  },
  {
    icon: Rocket,
    title: 'SaaS Development',
    description: 'Scalable SaaS platforms with robust architecture and seamless user experiences.',
    features: ['Multi-tenancy', 'Subscription', 'Dashboard', 'Cloud Hosting'],
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    description: 'Lightning-fast websites optimized for speed, SEO, and exceptional user experience.',
    features: ['Speed Optimization', 'Core Web Vitals', 'CDN Setup', 'Caching'],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative">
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
              Our Services
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Everything You Need To
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Dominate Online
              </span>
            </h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              From concept to launch, we provide end-to-end solutions that transform your vision into reality.
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative h-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:border-purple-500/50">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/10 group-hover:to-pink-600/10 rounded-2xl transition-all duration-300" />

                <div className="relative">
                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>

                  {/* Description */}
                  <p className="text-white/60 mb-6 leading-relaxed">{service.description}</p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-white/50">
                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
