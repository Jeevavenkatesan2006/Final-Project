/* eslint-disable no-unused-vars */
import React, { useEffect, useRef } from "react";
import { motion, animate, useInView, useMotionValue, useTransform } from "framer-motion";
import {
  BookOpen,
  Users,
  Trophy,
  Zap,
  CheckCircle,
  Target,
  Box,
  Scale,
} from "lucide-react";

/* ---------------------------------------
   FADE UP
---------------------------------------- */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

/* ---------------------------------------
   COUNT UP (NO CRASH)
---------------------------------------- */
const CountUp = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false });

  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.floor(v));

  useEffect(() => {
    if (isInView) {
      count.set(0);
      animate(count, value, {
        duration: 2,
        ease: "easeOut",
      });
    }
  }, [isInView, value, count]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
};

/* ---------------------------------------
   PARALLAX CARD
---------------------------------------- */
const ParallaxCard = ({ icon: Icon, title, description, gradient, delay }) => (
  <motion.div
    className="bg-white p-6 rounded-xl shadow-lg min-w-[260px]"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.05 }}
  >
    <div
      className="p-3 w-12 h-12 rounded-lg mb-4"
      style={{ background: gradient }}
    >
      <Icon className="text-white" />
    </div>
    <h3 className="font-bold text-lg">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </motion.div>
);

/* ---------------------------------------
   SINGLE ROW MARQUEE (SAFE)
---------------------------------------- */
const Marquee = ({ children }) => (
  <div className="overflow-hidden py-6">
    <motion.div
      className="flex gap-6 w-max"
      animate={{ x: ["0%", "-100%"] }}
      transition={{
        repeat: Infinity,
        duration: 20,
        ease: "linear",
      }}
    >
      {children}
      {children}
    </motion.div>
  </div>
);

/* ---------------------------------------
   WHY CHOOSE
---------------------------------------- */
const WhyChooseSection = () => {
  const features = [
    {
      icon: Trophy,
      gradient: "linear-gradient(135deg, #ffcc00, #ff9100)",
      title: "Score-Based Discounts",
      description: "Save up to ₹3,000 based on quiz performance.",
    },
    {
      icon: BookOpen,
      gradient: "linear-gradient(135deg, #42a5f5, #1e88e5)",
      title: "Premium Courses",
      description: "Top-quality learning modules.",
    },
    {
      icon: Users,
      gradient: "linear-gradient(135deg, #00e676, #00c853)",
      title: "300+ Question Bank",
      description: "Every quiz attempt is unique.",
    },
    {
      icon: Scale,
      gradient: "linear-gradient(135deg, #ff4081, #e91e63)",
      title: "AI Assistant",
      description: "Instant doubt clarification.",
    },
  ];

  return (
    <section className="py-24 bg-blue-200">
      <div className="container mx-auto px-6 text-center">
        <motion.h2
          className="text-4xl font-bold mb-12"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
        >
          Why Choose LearnQuest?
        </motion.h2>

        <div className="flex gap-6 overflow-x-auto">
          {features.map((f, i) => (
            <ParallaxCard key={i} {...f} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------------------------------------
   HOW IT WORKS (FIXED)
---------------------------------------- */
const HowItWorksSection = () => {
  const stats = [
    { icon: Users, value: 1000, suffix: "+", label: "Active Students" },
    { icon: BookOpen, value: 10, suffix: "+", label: "Premium Courses" },
    { icon: Target, value: 95, suffix: "%", label: "Success Rate" },
    { icon: Box, value: 300, suffix: "+", label: "Quiz Questions" },
  ];

  const discounts = [
    { amount: "₹500", points: "20+ Points", bg: "#33F208FF" },
    { amount: "₹600", points: "30+ Points", bg: "#0284c7" },
    { amount: "₹750", points: "40+ Points", bg: "#10b981" },
    { amount: "₹1,000", points: "50+ Points", bg: "#F9169E82" },
    { amount: "₹2,000", points: "60+ Points", bg: "#8b5cf6" },
    { amount: "₹3,000", points: "70+ Points", bg: "#fbbf24" },
  ];

  return (
    <section className="py-24 bg-blue-100">
      <div className="container mx-auto px-6">

        {/* STATS */}
        <div className="flex justify-around mb-16 flex-wrap">
          {stats.map((s, i) => (
            <div key={i} className="text-center p-4">
              <s.icon size={32} className="mx-auto mb-2" />
              <p className="text-3xl font-bold">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="text-gray-600">{s.label}</p>
            </div>
          ))}
        </div>

        <motion.h2 className="text-4xl font-bold text-center mb-10">
          How It Works
        </motion.h2>

        {/* SINGLE MARQUEE ROW */}
        <Marquee>
          {discounts.map((d, i) => (
            <div
              key={i}
              className="w-40 h-32 rounded-xl flex flex-col items-center justify-center text-white"
              style={{ background: d.bg }}
            >
              <span className="text-2xl font-bold">{d.amount}</span>
              <span className="text-sm">{d.points}</span>
            </div>
          ))}
        </Marquee>

        <div className="text-center mt-8">
          <div className="bg-green-100 text-green-600 px-4 py-2 rounded-full inline-flex items-center">
            <CheckCircle size={16} className="mr-2" />
            Discounts apply to all courses
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------------------------------------
   CTA + FOOTER
---------------------------------------- */
const CTABanner = () => (
  <section className="bg-blue-100 py-24 text-center">
    <h2 className="text-4xl font-bold mb-4">Ready to Start Learning?</h2>
    <button className="px-8 py-3 bg-blue-600 text-white rounded-lg">
      Start Quiz Free <Zap className="inline ml-2" />
    </button>
  </section>
);

const Footer = () => (
  <footer className="bg-blue-50 py-4 border-t text-center text-sm">
    © 2026 LearnQuest — Final Year Project
  </footer>
);

export { WhyChooseSection, HowItWorksSection, CTABanner, Footer };
