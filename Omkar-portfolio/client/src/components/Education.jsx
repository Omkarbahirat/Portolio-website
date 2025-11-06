import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Education = () => {
  const { colors } = useTheme();

  const education = [
    {
      id: 'btech',
      degree: 'B.Tech in Information Technology [CORE]',
      institution: 'MIT ADT University, Loni Kalbhor, Pune',
      duration: '2023 - 2027',
      details: ['Core: Information Technology', 'Relevant coursework: Data Structures, Databases'],
    },
    {
      id: 'hsc',
      degree: 'Higher Secondary Certificate (Class 12)',
      institution: 'India',
      duration: '2023',
      details: ['Score: 60%'],
    },
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: colors.background }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-3" style={{ color: colors.text }}>
            Education
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ backgroundColor: colors.primary }} />
        </motion.div>

        <div className="relative">
          {/* center vertical line for md+ (behind cards) */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0"
            style={{ backgroundColor: colors.border, transform: 'translateX(-50%)', width: '2px', zIndex: 0 }}
          />

          <div className="space-y-16">
            {education.map((edu, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.article
                  key={edu.id}
                  className={`relative z-10 md:flex md:items-start md:justify-between md:gap-8 md:px-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.12 }}
                >
                  {/* marker on center line */}
                  <div className="absolute left-1/2 top-6 md:top-8 transform -translate-x-1/2 md:-translate-x-1/2">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center"
                      style={{
                        backgroundColor: colors.primary,
                        border: `4px solid ${colors.background}`,
                        boxShadow: `0 6px 18px rgba(0,0,0,0.35)`,
                        zIndex: 20,
                      }}
                      aria-hidden
                    />
                  </div>

                  {/* content card */}
                  <div className="md:w-6/12 px-6">
                    <div className="relative mx-auto max-w-2xl w-full p-6 md:p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow" style={{ backgroundColor: colors.cardBg, border: `1px solid ${colors.border}`, zIndex: 30 }}>
                      {/* year badge */}
                      <span className="absolute right-3 top-3 text-xs font-medium px-2 py-1 rounded-md" style={{ backgroundColor: colors.background, color: colors.textSecondary, border: `1px solid ${colors.border}` }}>{edu.duration}</span>

                      <div className="flex items-center justify-between">
                        <h3 className="text-lg md:text-xl font-semibold" style={{ color: colors.primary }}>
                          {edu.degree}
                        </h3>
                      </div>

                      <p className="mt-2 text-sm font-medium" style={{ color: colors.text }}>
                        {edu.institution}
                      </p>

                      {edu.details && (
                        <ul className="mt-3 space-y-1 text-sm" style={{ color: colors.textSecondary }}>
                          {edu.details.map((d, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span style={{ color: colors.primary }}>▹</span>
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
