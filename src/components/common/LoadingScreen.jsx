import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BrandMark from './BrandMark';
import './LoadingScreen.css';

export default function LoadingScreen({ enabled = true, brandShort = 'ABDUL_DX', fullName = 'Abdulrauf Shittu Saleh' }) {
  const [visible, setVisible] = useState(() => {
    if (!enabled) return false;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return !sessionStorage.getItem('abdul_dx_intro_shown');
  });

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('abdul_dx_intro_shown', '1');
    }, 850);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          aria-hidden="true"
        >
          <div className="loading-screen__inner">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <BrandMark label={brandShort} size="lg" />
            </motion.div>
            <div className="loading-screen__bar-track">
              <motion.div
                className="loading-screen__bar-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <span className="loading-screen__caption">{fullName}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
