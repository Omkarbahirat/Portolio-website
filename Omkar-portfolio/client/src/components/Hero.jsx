import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiInstagram, FiCode } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const Hero = () => {
  const { colors } = useTheme();
  const [offsetY, setOffsetY] = useState(0);
  const targetRef = useRef(0);
  const animRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => (targetRef.current = window.scrollY || 0);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Smooth lerp loop
    const loop = () => {
      animRef.current = requestAnimationFrame(loop);
      const current = offsetY;
      const target = targetRef.current;
      const next = current + (target - current) * 0.12;
      if (Math.abs(next - current) > 0.1) setOffsetY(next);
    };
    animRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const socialLinks = [
    { icon: FiGithub, url: 'https://github.com/Omkarbahirat', label: 'GitHub' },
    { icon: FiLinkedin, url: 'https://www.linkedin.com/in/omkar-bahirat', label: 'LinkedIn' },
    { icon: FiInstagram, url: 'https://www.instagram.com/', label: 'Instagram' },
    { icon: FiCode, url: 'https://leetcode.com/u/alpha_on_leet/', label: 'LeetCode' },
  ];

  const isDark = colors.background && colors.background.toLowerCase().trim() === '#000000';

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
      {/* Background blobs */}
      <div className="absolute inset-0 -z-10">
        {/* Solid background (dark mode) with gentle parallax for decorative blobs */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundColor: colors.background,
            transform: `translateY(${offsetY * 0.03}px)`,
            willChange: 'transform',
            opacity: 1,
          }}
        />
        <div
          aria-hidden
          className="absolute rounded-full filter blur-3xl opacity-30"
          style={{
            width: 520,
            height: 520,
            left: '-10%',
            top: '-10%',
            background: `radial-gradient(circle at 30% 30%, ${colors.primary}33, transparent 30%)`,
            transform: `translateY(${offsetY * 0.06}px)`,
          }}
        />

        <div
          aria-hidden
          className="absolute rounded-full filter blur-2xl opacity-20"
          style={{
            width: 420,
            height: 420,
            right: '-6%',
            top: '10%',
            background: `radial-gradient(circle at 70% 70%, ${colors.primary}22, transparent 30%)`,
            transform: `translateY(${offsetY * 0.03}px)`,
          }}
        />

        {/* subtle pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle, ${colors.primary} 0.6px, transparent 0.6px)`,
            backgroundSize: '40px 40px',
            transform: `translateY(${offsetY * 0.02}px)`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>

          {/* Name & Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-3" style={{ color: colors.text, textShadow: isDark ? '0 6px 24px rgba(0,0,0,0.6)' : '0 2px 6px rgba(0,0,0,0.08)' }}>
            Omkar Bahirat
          </h1>

          <p className="text-xl md:text-2xl font-semibold mb-6" style={{ color: colors.primary }}>
            Full Stack Developer
          </p>

          <p className="max-w-3xl mx-auto text-base md:text-lg text-center mb-8" style={{ color: colors.text, lineHeight: 1.6 }}>
            I'm a passionate Python developer and open-source contributor building efficient, meaningful software.
            I enjoy collaborating on open-source projects and am seeking internship opportunities to grow as a developer.
          </p>

          {/* CTA + Social */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full font-semibold transition-transform transition-shadow"
              style={{ backgroundColor: colors.primary, color: colors.background, boxShadow: `0 10px 30px ${colors.primary}30` }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = '')}
            >
              View Projects
            </a>

            <div className="flex items-center gap-3">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: colors.cardBg, color: colors.primary, boxShadow: `0 6px 20px ${colors.primary}20` }}
                  aria-label={s.label}
                >
                  <s.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div className="mt-12 flex justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          <div className="w-8 h-12 rounded-full border-2 flex items-start justify-center p-1" style={{ borderColor: colors.primary }}>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.primary }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
