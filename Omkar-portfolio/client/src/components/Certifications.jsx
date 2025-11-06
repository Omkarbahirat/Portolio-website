import { motion } from 'framer-motion';
import { FiAward, FiExternalLink } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const Certifications = () => {
  const { colors } = useTheme();

  const certifications = [
    {
      title: 'Open Source Software Development, Linux and Git',
      organization: 'The Linux Foundation',
      date: '2025',
      url: '#', // Add actual certificate URL
    },
  ];

  return (
    <section
      id="certifications"
      className="py-20 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: colors.background }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: colors.text }}
          >
            Certifications
          </h2>
          <div
            className="w-20 h-1 mx-auto rounded-full"
            style={{ backgroundColor: colors.primary }}
          />
        </motion.div>

        <div className="space-y-4">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              whileHover={{ boxShadow: `0 10px 30px ${colors.primary}20` }}
              className="w-full p-4 rounded-xl transition-all duration-200 flex items-center justify-between"
              style={{ backgroundColor: colors.cardBg, border: `1px solid ${colors.border}` }}
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full font-semibold" style={{ backgroundColor: `${colors.primary}20`, color: colors.primary }}>
                  {index + 1}
                </div>

                <div>
                  <div className="text-sm font-semibold" style={{ color: colors.text }}>{cert.title}</div>
                  <div className="text-xs mt-1" style={{ color: colors.textSecondary }}>{cert.organization} • {cert.date}</div>
                </div>
              </div>

              <motion.a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md font-medium"
                style={{ backgroundColor: colors.primary, color: colors.background }}
                aria-label={`View certificate ${cert.title}`}
              >
                <span>View</span>
                <FiExternalLink size={16} />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
