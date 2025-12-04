'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircleQuestion, ArrowUpRight, ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Is Supercharge.cx just another template or boilerplate?",
    answer: "No. It's an opinionated, production-grade architecture with integrated security, caching, resilience, and observability — not just UI and basic auth."
  },
  {
    question: "Can I customize the stack?",
    answer: "Absolutely. The architecture is modular by design. You can swap out components, services, or databases while keeping the core benefits of the structured foundation."
  },
  {
    question: "What tech stack does it use?",
    answer: "We use industry-standard, modern technologies: Next.js 15 for the frontend, NestJS 11 for the backend, and fully typed interfaces between them."
  },
  {
    question: "Is it suitable for non-technical founders?",
    answer: "While the code is clean and well-documented, it is a professional dev tool. We recommend having at least one developer on your team to get the most out of it."
  },
  {
    question: "Does it handle scaling?",
    answer: "Yes. The system is designed with dual gateways, caching strategies, and database optimization to handle growth from 10 users to 10,000 without a rewrite."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-black py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 mb-8">
            <MessageCircleQuestion className="w-3 h-3 text-white" />
            <span className="text-[10px] font-medium tracking-wider text-zinc-400 uppercase">FAQ's</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-medium text-white mb-6 tracking-tight">
            Frequently Asked <span className="font-serif italic text-zinc-400">Questions</span>
          </h2>
          
          <p className="text-zinc-400 text-lg font-light tracking-wide">
            Find quick answers to the most common support questions
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Card */}
          <div className="lg:col-span-1 h-full">
            <div className="bg-[#0A0A0A] border border-zinc-800 rounded-3xl p-8 h-full flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-12 h-12 rounded-full bg-zinc-900/50 border border-zinc-800 flex items-center justify-center">
                <HelpCircle className="w-6 h-6 text-zinc-100" strokeWidth={1.5} />
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl text-white font-medium">Still Have Questions?</h3>
                <p className="text-zinc-400 font-light leading-relaxed max-w-[280px] mx-auto">
                  Can't find the answer you're looking for? Reach out to our support team.
                </p>
              </div>

              <button className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors group">
                <span className="text-zinc-300 font-medium group-hover:text-white">Contact Support</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
              </button>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-2 space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-[#0A0A0A] border border-zinc-800 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-zinc-200 font-light text-lg">{faq.question}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-zinc-500 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`} 
                  />
                </button>
                
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-0">
                        <p className="text-zinc-400 font-light leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
