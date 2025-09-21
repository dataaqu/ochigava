// @ts-nocheck
'use client';

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, AnimatePresence } from "framer-motion";
import { items } from './constant';

const ONE_SECOND = 1000;
const AUTO_DELAY = ONE_SECOND * 10;
const DRAG_BUFFER = 50;

const SPRING_OPTIONS = {
  type: "spring",
  mass: 3,
  stiffness: 400,
  damping: 50,
};

const SwipeCarousel = () => {
  const [imgIndex, setImgIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);
  const dragX = useMotionValue(0);

  useEffect(() => {
    const intervalRef = setInterval(() => {
      const x = dragX.get();

      if (x === 0) {
        setImgIndex((pv) => {
          if (pv === items.length - 1) {
            return 0;
          }
          return pv + 1;
        });
      }
    }, AUTO_DELAY);

    return () => clearInterval(intervalRef);
  }, []);

  const onDragEnd = () => {
    const x = dragX.get();

    if (x <= -DRAG_BUFFER && imgIndex < items.length - 1) {
      setImgIndex((pv) => pv + 1);
    } else if (x >= DRAG_BUFFER && imgIndex > 0) {
      setImgIndex((pv) => pv - 1);
    }
  };

  return (
    <div className="relative bg-black py-8 max-w-6xl mx-auto min-h-[400px]">
      <div className="overflow-hidden max-w-4xl mx-auto">
        <motion.div
          drag="x"
          dragConstraints={{
            left: 0,
            right: 0,
          }}
          style={{
            x: dragX,
          }}
          animate={{
            translateX: `-${imgIndex * 100}%`,
          }}
          transition={SPRING_OPTIONS}
          onDragEnd={onDragEnd}
          className="flex cursor-grab items-center active:cursor-grabbing"
        >
          <Images imgIndex={imgIndex} setSelectedImage={setSelectedImage} />
        </motion.div>
      </div>

      <Dots imgIndex={imgIndex} setImgIndex={setImgIndex} />
      
      {/* Modal for enlarged image */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={SPRING_OPTIONS}
              className="relative max-w-3xl max-h-[50vh] w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedImage}
                  alt="Enlarged view"
                  className="w-full h-full object-contain rounded-lg shadow-2xl"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute -top-2 -right-2 bg-black/70 hover:bg-black/90 text-white rounded-full p-2 transition-colors shadow-lg z-10 backdrop-blur-sm border border-white/20"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Images = ({ imgIndex, setSelectedImage }) => {
  return (
    <>
      {items.map((item, idx) => {
        return (
          <motion.div
            key={idx}
            style={{
              backgroundImage: `url(${item.url})`,
              backgroundSize: "contain",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
            animate={{
              scale: imgIndex === idx ? 1 : 0.85,
            }}
            transition={SPRING_OPTIONS}
            className="aspect-video w-full max-w-4xl mx-auto shrink-0 rounded-xl bg-black cursor-pointer hover:scale-105"
            onClick={() => setSelectedImage(item.url)}
            whileHover={{ scale: imgIndex === idx ? 1.05 : 0.9 }}
          />
        );
      })}
    </>
  );
};

const Dots = ({ imgIndex, setImgIndex }) => {
  return (
    <div className="mt-4 flex w-full justify-center gap-2">
      {items.map((_, idx) => {
        return (
          <button
            key={idx}
            onClick={() => setImgIndex(idx)}
            className={`h-3 w-3 rounded-full transition-colors ${
              idx === imgIndex ? "bg-green-500" : "bg-neutral-500"
            }`}
          />
        );
      })}
    </div>
  );
};


const MyWorks: React.FC = () => {
  return (
    <motion.section 
      className="w-full bg-black py-8 sm:py-16 lg:py-20 relative overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Background Graphic Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-green-500/10 to-transparent rounded-full blur-3xl animate-pulse-subtle"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tr from-blue-500/10 to-transparent rounded-full blur-3xl animate-pulse-subtle-delayed"></div>
        
        {/* Geometric Lines */}
        <svg className="absolute top-1/4 left-0 w-64 h-64 text-gray-800/10" viewBox="0 0 200 200">
          <path d="M0 100 L100 0 L200 100 L100 200 Z" stroke="currentColor" strokeWidth="1" fill="none" className="animate-path-draw"/>
        </svg>
        
        {/* Dots Pattern */}
        <div className="absolute top-20 right-10 grid grid-cols-5 gap-3 opacity-10">
          {[...Array(15)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-green-400 rounded-full animate-fade-in-stagger" style={{animationDelay: `${i * 0.1}s`}}></div>
          ))}
        </div>
        
        {/* Abstract Shapes */}
        <div className="absolute bottom-1/3 left-10">
          <div className="w-32 h-32 border border-gray-800/20 rounded-full animate-spin-slow"></div>
          <div className="absolute top-8 left-8 w-16 h-16 bg-gradient-to-br from-green-500/5 to-blue-500/5 rounded-lg animate-float-subtle"></div>
        </div>
        
        {/* Gradient Mesh */}
        <svg className="absolute bottom-0 right-0 w-full h-1/2 opacity-5" viewBox="0 0 1200 400">
          <defs>
            <linearGradient id="mesh-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.1"/>
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.05"/>
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.1"/>
            </linearGradient>
          </defs>
          <path d="M0 400 Q300 300 600 350 T1200 300 L1200 400 Z" fill="url(#mesh-gradient)"/>
        </svg>
        
        {/* Floating Particles */}
        <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-green-400/30 rounded-full animate-float"></div>
        <div className="absolute top-1/3 left-1/2 w-3 h-3 bg-blue-400/30 rounded-full animate-float-delayed"></div>
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-purple-400/30 rounded-full animate-float-slow"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
              MY <span className="text-green-500">WORKS</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-blue-400 rounded-full mx-auto mb-4"></div>
            <p className="text-gray-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed px-4">
              Explore my creative portfolio through this interactive carousel
            </p>
          </motion.div>
        </div>

        {/* Carousel */}
        <motion.div 
          className="w-full"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <SwipeCarousel />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default MyWorks;