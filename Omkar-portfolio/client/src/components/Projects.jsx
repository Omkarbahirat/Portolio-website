import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const Projects = () => {
  const { colors } = useTheme();

  const projects = [
    {
      title: 'Legal Case Management System',
      description:
        'Developed an open-source Legal Case Management System to streamline case tracking, client management, and document handling for legal professionals. Focused on creating a secure, scalable, and user-friendly web application.',
      stack: ['Python', 'Node.js', 'Express.js', 'MongoDB', 'React'],
      github: 'https://github.com/Omkarbahirat/Legal-case',
      live: null,
      image: null,
    },
    {
      title: 'JARVIS - Voice Assistant',
      description:
        'Personal voice assistant using Python capable of performing tasks such as web searches, opening applications, and responding to voice commands. Integrated speech recognition and text-to-speech functionalities for interactive communication.',
      stack: ['Python', 'Speech Recognition', 'Text-to-Speech'],
      github: 'https://github.com/Omkarbahirat/JARVIS---Auto-reply-ai-chat-bot',
      live: null,
      image: null,
    },
    {
      title: 'Eklavya - Student Coach Hub',
      description:
        'Modern web platform enabling seamless interaction between students and coaches. Features responsive design with Tailwind CSS and easy deployment. Built with React, TypeScript, and Vite for optimal performance.',
      stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
      github: 'https://github.com/Omkarbahirat/eklavya-student-coach-hub',
      live: null,
      image: null,
    },
  ];

  return (
    <section
      id="projects"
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
            Projects
          </h2>
          <div
            className="w-20 h-1 mx-auto rounded-full"
            style={{ backgroundColor: colors.primary }}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{
                scale: 1.05,
                boxShadow: `0 10px 30px ${colors.primary}30`,
              }}
              className="rounded-lg shadow-lg overflow-hidden transition-all duration-300"
              style={{
                backgroundColor: colors.cardBg,
                border: `2px solid ${colors.border}`,
              }}
            >
              {/* Project Image Placeholder */}
              <div
                className="h-48 flex items-center justify-center"
                style={{
                  backgroundColor: `${colors.primary}20`,
                }}
              >
                <div
                  className="text-6xl font-bold opacity-50"
                  style={{ color: colors.primary }}
                >
                  {project.title.charAt(0)}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{ color: colors.text }}
                >
                  {project.title}
                </h3>

                <p
                  className="text-sm mb-4 line-clamp-4"
                  style={{ color: colors.textSecondary }}
                >
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: `${colors.primary}20`,
                        color: colors.primary,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex space-x-4">
                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300"
                      style={{
                        backgroundColor: colors.primary,
                        color: colors.background,
                      }}
                    >
                      <FiGithub size={18} />
                      <span>Code</span>
                    </motion.a>
                  )}

                  {project.live && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300"
                      style={{
                        backgroundColor: colors.border,
                        color: colors.text,
                      }}
                    >
                      <FiExternalLink size={18} />
                      <span>Live</span>
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
