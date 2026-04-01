/* eslint-disable no-unused-vars */
// src/components/Hero.jsx

import React, { useState, useEffect } from "react";
import { Star, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

// Slideshow Images
const IMAGES = [
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800",
  "https://instituteofcoding.org/wp-content/uploads/2024/07/IoC_New-Year_Carousel-2.jpg",
];

// Typewriter text options
const TYPEWRITER_TEXTS = [
  "Learn Smarter",
  "Pay Less",
  "Upgrade Skills",
  "Crack the Quiz",
];

const Card = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % IMAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="relative w-full md:w-5/12 h-[450px] bg-white rounded-3xl p-4 shadow-2xl overflow-hidden"
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      whileHover={{ scale: 1.03, boxShadow: "0 25px 60px rgba(0,0,0,0.25)" }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="w-full h-full bg-cover bg-center rounded-2xl"
          style={{ backgroundImage: `url(${IMAGES[index]})` }}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.7 }}
        />
      </AnimatePresence>

      {/* Discount Badge */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="absolute bottom-0 right-0 p-4 rounded-tl-3xl shadow-xl
        bg-gradient-to-br from-pink-500 to-rose-600"
      >
        <div className="text-white text-sm text-center">
          <p className="text-2xl font-bold">₹3,000</p>
          <p className="text-xs">Max Discount</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Hero = () => {
  const navigate = useNavigate();

  const [textIndex, setTextIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");

  // TYPEWRITER EFFECT
  useEffect(() => {
    const text = TYPEWRITER_TEXTS[textIndex];
    let i = 0;

    const typer = setInterval(() => {
      setDisplayed(text.slice(0, i));
      i++;
      if (i > text.length) {
        clearInterval(typer);
        setTimeout(() => {
          setTextIndex((prev) => (prev + 1) % TYPEWRITER_TEXTS.length);
        }, 1200);
      }
    }, 120);

    return () => clearInterval(typer);
  }, [textIndex]);

  return (
    <div className="w-full min-h-[calc(100vh-80px)] bg-sky-50 py-16">
      <main className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">

        {/* LEFT CONTENT */}
        <motion.div
          className="w-full md:w-6/12 space-y-8"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.18 } },
          }}
        >
          {/* Tagline */}
          <motion.p
            variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
            className="flex items-center text-primary-blue font-semibold"
          >
            <Zap size={18} className="mr-2 text-primary-blue" />
            India’s First Quiz-Based Discount Platform
          </motion.p>

          {/* HEADLINE WITH TYPEWRITER + GRADIENT ANIMATION */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            className="text-5xl md:text-6xl font-extrabold leading-tight"
          >
            <span className="block text-gray-900 mb-2">  
              {displayed}
              <span className="border-r-4 border-blue-500 ml-1 animate-pulse"></span>
            </span>

            <span className="bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-[gradientMove_3s_ease_infinite]">
              Pay Less, Learn More
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            className="text-lg md:text-xl text-gray-600 max-w-lg"
          >
            Take a quick quiz, score high, and unlock discounts up to ₹3,000.
          </motion.p>

          {/* CTA BUTTONS */}
          <motion.div
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            className="flex space-x-4"
          >
            {/* QUIZ BTN */}
            <motion.button
              onClick={() => navigate("/quiz")}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              className="flex items-center px-8 py-3 
              bg-gradient-to-r from-blue-600 to-indigo-700
              text-white font-semibold rounded-lg shadow-xl"
            >
              Take Quiz Now <Zap size={18} className="ml-2" />
            </motion.button>

            {/* COURSES BTN */}
            <motion.button
              onClick={() => navigate("/courses")}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              className="px-8 py-3 bg-white border border-gray-300 rounded-lg font-semibold
              hover:bg-gray-200 transition-all"
            >
              Browse Courses →
            </motion.button>
          </motion.div>

          {/* Ratings */}
          <motion.div
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            className="flex items-center space-x-4 pt-4"
          >
            <div className="flex text-yellow-500 space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="fill-yellow-500" />
              ))}
            </div>
            <span className="text-gray-500">Trusted by 10,000+ students</span>
          </motion.div>
        </motion.div>

        {/* IMAGE CARD */}
        <Card />

      </main>

      {/* Extra CSS Animation for Gradient */}
      <style>{`
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

    </div>
  );
};

export default Hero;
