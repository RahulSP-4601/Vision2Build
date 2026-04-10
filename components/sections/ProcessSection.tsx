'use client';

import { motion } from 'framer-motion';
import { Lightbulb, Pencil, Code, Rocket } from 'lucide-react';

const steps = [
  {
    icon: Lightbulb,
    number: '01',
    title: 'Discovery & Strategy',
    description: 'We dive deep into your business goals, target audience, and competitive landscape to craft a winning strategy.',
    color: 'from-blue-600 to-cyan-600',
  },
  {
    icon: Pencil,
    number: '02',
    title: 'Design & Prototype',
    description: 'Our designers create stunning mockups and interactive prototypes that bring your vision to life.',
    color: 'from-purple-600 to-pink-600',
  },
  {
    icon: Code,
    number: '03',
    title: 'Development & Testing',
    description: 'Expert developers build your website with clean code, rigorous testing, and attention to every detail.',
    color: 'from-orange-600 to-red-600',
  },
  {
    icon: Rocket,
    number: '04',
    title: 'Launch & Growth',
    description: 'We launch your site, monitor performance, and provide ongoing support to ensure continued success.',
    color: 'from-green-600 to-teal-600',
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 relative">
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
              Our Process
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                From Concept To
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Launch In 4 Steps
              </span>
            </h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Our proven process ensures your project is delivered on time, on budget, and beyond expectations.
            </p>
          </motion.div>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connecting Line (Desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-white/20 to-transparent -z-10" />
              )}

              <div className="relative h-full">
                {/* Number Badge */}
                <div className="absolute -top-4 -right-4 text-6xl font-bold text-white/5">
                  {step.number}
                </div>

                {/* Card */}
                <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 h-full">
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${step.color} rounded-xl mb-6`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>

                  {/* Description */}
                  <p className="text-white/60 leading-relaxed">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
