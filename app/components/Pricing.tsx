"use client";
import React, { useState } from 'react';
import { Check, Sparkles, HeartHandshake, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: "Starter",
      price: "$50",
      description: "Perfect for individuals and small teams just getting started.",
      features: [
        "3 Automated Workflows",
        "Basic AI Assistant Access",
        "Email + Slack Integration",
        "Monthly Performance Reports",
        "Email Support"
      ],
      highlight: false
    },
    {
      name: "Pro",
      price: "$90",
      description: "Ideal for growing businesses needing advanced automation.",
      features: [
        "10+ Automated Workflows",
        "Advanced AI Assistant Features",
        "Bi-Weekly Strategy Reviews",
        "CRM + Marketing Tool Integrations",
        "Priority Support"
      ],
      highlight: true,
      badge: "Popular"
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: " tailored solutions for large organizations with complex needs.",
      features: [
        "Unlimited Custom Workflows",
        "Dedicated AI Strategist",
        "API & Private Integrations",
        "Real-Time Performance Dashboards",
        "24/7 Premium Support + SLA"
      ],
      highlight: false
    }
  ];

  return (
    <section className="w-full bg-black py-24 px-4 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-96 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800">
            <Tag className="w-3 h-3 text-white" />
            <span className="text-[10px] font-medium tracking-wider text-zinc-400 uppercase">Pricing</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-medium text-white tracking-tight">
            Flexible Plans for <span className="font-serif italic text-zinc-400">Everyone</span>
          </h2>
          
          <p className="text-zinc-400 text-lg font-light tracking-wide max-w-xl mx-auto">
            Choose a plan that fits your goals and scale as you grow
          </p>

          {/* Billing Toggle */}
          <div className="flex justify-center mt-8">
            <div className="bg-zinc-900/50 p-1 rounded-full border border-zinc-800 flex items-center relative">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`relative z-10 px-6 py-2 text-sm font-medium transition-colors duration-200 ${
                  billingCycle === 'monthly' ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`relative z-10 px-6 py-2 text-sm font-medium transition-colors duration-200 ${
                  billingCycle === 'yearly' ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Yearly <span className="ml-1 text-emerald-400 text-xs">Save 20%</span>
              </button>
              <motion.div
                className="absolute top-1 bottom-1 bg-zinc-800 rounded-full shadow-sm"
                initial={false}
                animate={{
                  x: billingCycle === 'monthly' ? 0 : '100%',
                  width: billingCycle === 'monthly' ? '96px' : '148px' // Approximate widths
                }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                style={{ left: '4px' }}
              />
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={plan.name}
              className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-300 ${
                plan.highlight 
                  ? 'bg-[#0A0A0A] border-zinc-700 shadow-2xl shadow-blue-900/10' 
                  : 'bg-black border-zinc-800 hover:border-zinc-700'
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-500 to-transparent opacity-50" />
              )}
              
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-medium text-white">{plan.name}</h3>
                  {plan.badge && (
                    <span className="px-3 py-1 bg-zinc-800 text-white text-xs font-medium rounded-full border border-zinc-700 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      {plan.badge}
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-semibold text-white tracking-tight">
                    {plan.price}
                  </span>
                  {plan.price !== 'Custom' && (
                    <span className="text-zinc-500 font-light">/month</span>
                  )}
                </div>
              </div>

              {/* CTA Button */}
              <button className={`w-full py-4 px-6 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 group mb-8 ${
                plan.highlight
                  ? 'bg-white text-black hover:bg-zinc-200 shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)]'
                  : 'bg-zinc-900 text-white hover:bg-zinc-800 border border-zinc-800'
              }`}>
                Get Started
                <svg 
                  width="12" 
                  height="12" 
                  viewBox="0 0 12 12" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="transform transition-transform group-hover:translate-x-1"
                >
                  <path d="M1 6H11M11 6L6 1M11 6L6 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {/* Divider */}
              <div className="h-px bg-zinc-800/50 w-full mb-8" />

              {/* Features */}
              <div className="space-y-4 flex-grow">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-zinc-400 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span className="text-zinc-400 text-sm font-light leading-tight">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 max-w-xl mx-auto">
          <div className="bg-zinc-900/30 border border-zinc-800/50 rounded-2xl p-4 flex items-center justify-center gap-3 text-center backdrop-blur-sm">
            <HeartHandshake className="w-5 h-5 text-zinc-400" />
            <p className="text-zinc-400 text-sm">
              We donate <span className="text-white font-medium">2%</span> of your membership to pediatric wellbeing
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

