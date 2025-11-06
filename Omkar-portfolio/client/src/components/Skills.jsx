import { motion } from 'framer-motion';
import { useState } from 'react';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import { useTheme } from '../context/ThemeContext';

const Skills = () => {
  const { colors } = useTheme();

  // Flat list of skills with categories — easier to filter by tabs
  const skills = [
    { name: 'Python', category: 'Languages', level: 90 },
    { name: 'JavaScript', category: 'Languages', level: 85 },
    { name: 'Java', category: 'Languages', level: 75 },

    { name: 'React', category: 'Frontend', level: 88 },
    { name: 'HTML/CSS', category: 'Frontend', level: 92 },
    { name: 'Tailwind CSS', category: 'Frontend', level: 82 },

    { name: 'Node.js', category: 'Backend', level: 82 },
    { name: 'Express.js', category: 'Backend', level: 80 },
    { name: 'MongoDB', category: 'Backend', level: 75 },
    { name: 'MySQL', category: 'Backend', level: 70 },

    { name: 'Docker', category: 'DevOps', level: 65 },
    { name: 'Git/GitHub', category: 'Tools', level: 90 },
    { name: 'Figma', category: 'Tools', level: 70 },
    { name: 'CI/CD', category: 'DevOps', level: 60 },
    { name: 'API Integration', category: 'Tools', level: 85 },
  ];

  // derive tabs from data (keep stable order)
  const derivedTabs = ['All', 'Frontend', 'Backend', 'DevOps', 'Tools', 'Languages'];
  const [activeTab, setActiveTab] = useState('All');

  return (
    <section
      id="skills"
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
            Skills
          </h2>
          <div
            className="w-20 h-1 mx-auto rounded-full"
            style={{ backgroundColor: colors.primary }}
          />
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {derivedTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full font-medium focus:outline-none transition-colors ${activeTab === tab ? 'ring-2 ring-offset-2' : 'opacity-80'}`}
              style={{
                backgroundColor: activeTab === tab ? colors.primary : colors.cardBg,
                color: activeTab === tab ? colors.background : colors.text,
                border: `1px solid ${colors.border}`,
                boxShadow: activeTab === tab ? `0 6px 20px ${colors.primary}30` : 'none',
              }}
              aria-pressed={activeTab === tab}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Skill cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {skills
            .filter((s) => activeTab === 'All' || s.category === activeTab)
            .map((skill, i) => (
              <motion.div
                key={skill.name + i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
                className="p-4 rounded-lg"
                style={{ backgroundColor: colors.cardBg, border: `1px solid ${colors.border}` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-lg font-semibold" style={{ color: colors.text }}>{skill.name}</h4>
                  <span className="text-xs font-medium px-2 py-1 rounded" style={{ backgroundColor: colors.background, color: colors.textSecondary, border: `1px solid ${colors.border}` }}>{skill.category}</span>
                </div>

                <div className="mt-3 flex items-center gap-3">
                  <div aria-hidden className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, idx) => {
                      const starIndex = idx + 1;
                      const filled = Math.round((skill.level / 100) * 5) >= starIndex;
                      return filled ? (
                        <AiFillStar key={idx} size={18} style={{ color: colors.primary }} />
                      ) : (
                        <AiOutlineStar key={idx} size={18} style={{ color: colors.textSecondary }} />
                      );
                    })}
                  </div>
                  <div className="text-sm" style={{ color: colors.textSecondary }} aria-label={`${Math.round((skill.level / 100) * 5)}/5 stars`}>{Math.round((skill.level / 100) * 5)}/5</div>
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
