import { motion } from 'framer-motion';
import { FiBriefcase } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const WorkExperience = () => {
  const { colors } = useTheme();

  const experiences = [
    {
      role: 'Software Engineer Intern',
      company: 'OS Sci, Netherlands',
      duration: 'June 2025 – August 2025',
      description: [
        'Contributed to open-source software projects focused on automation and data-driven solutions.',
        'Developed and optimized Python-based applications to enhance performance and scalability.',
        'Collaborated with an international team using Git/GitHub and agile methodologies for efficient development cycles.',
        'Implemented new features, improved code quality, and ensured seamless integration across project modules.',
      ],
    },
  ];

  return (
    <section
      id="work"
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
            Work Experience
          </h2>
          <div
            className="w-20 h-1 mx-auto rounded-full"
            style={{ backgroundColor: colors.primary }}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-1 gap-8 justify-items-center">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{
                scale: 1.05,
                boxShadow: `0 10px 30px ${colors.primary}30`,
              }}
              className="p-6 rounded-lg shadow-lg transition-all duration-300 w-full"
              style={{
                backgroundColor: colors.cardBg,
                border: `2px solid ${colors.border}`,
              }}
            >
              <div
                className="inline-block p-3 rounded-lg mb-4"
                style={{ backgroundColor: `${colors.primary}20` }}
              >
                <FiBriefcase size={32} style={{ color: colors.primary }} />
              </div>

              <h3
                className="text-2xl font-bold mb-2"
                style={{ color: colors.primary }}
              >
                {exp.role}
              </h3>

              <p
                className="text-lg font-semibold mb-2"
                style={{ color: colors.text }}
              >
                {exp.company}
              </p>

              <p
                className="text-sm mb-4"
                style={{ color: colors.textSecondary }}
              >
                {exp.duration}
              </p>

              <ul className="space-y-2">
                {exp.description.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-start space-x-2 text-sm"
                    style={{ color: colors.textSecondary }}
                  >
                    <span style={{ color: colors.primary }}>▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
