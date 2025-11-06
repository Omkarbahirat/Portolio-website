import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiInstagram, FiCode, FiArrowUp } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const { colors } = useTheme();

  const socialLinks = [
    { icon: FiGithub, url: 'https://github.com/Omkarbahirat', label: 'GitHub' },
    { icon: FiLinkedin, url: 'https://www.linkedin.com/in/omkar-bahirat', label: 'LinkedIn' },
    { icon: FiInstagram, url: 'https://www.instagram.com/', label: 'Instagram' },
    { icon: FiCode, url: 'https://leetcode.com/u/alpha_on_leet/', label: 'LeetCode' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer
      className="py-12 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundColor: colors.cardBg,
        borderTop: `2px solid ${colors.border}`,
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Social Links */}
        <div className="flex justify-center space-x-6 mb-8">
          {socialLinks.map((social) => (
            <motion.a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 360 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 rounded-full transition-all duration-300"
              style={{
                backgroundColor: colors.background,
                color: colors.primary,
              }}
              aria-label={social.label}
            >
              <social.icon size={20} />
            </motion.a>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-center mb-6">
          <p
            className="text-sm"
            style={{ color: colors.textSecondary }}
          >
            © {new Date().getFullYear()} Omkar Bahirat. All rights reserved.
          </p>
        </div>

        {/* Back to Top Button (floating) */}
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={visible ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 12 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          className="fixed right-6 bottom-6 z-50 p-3 rounded-full"
          style={{
            backgroundColor: colors.primary,
            color: colors.background,
            boxShadow: `0 10px 30px ${colors.primary}30`,
            border: `2px solid ${colors.cardBg}`,
          }}
          aria-label="Back to top"
        >
          <FiArrowUp size={20} />
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;
