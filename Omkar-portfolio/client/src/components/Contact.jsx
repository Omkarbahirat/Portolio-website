import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const Contact = () => {
  const { colors } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('https://portolio-website-oryw.onrender.com/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Message sent successfully! I\'ll get back to you soon.',
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: data.message || 'Failed to send message. Please try again.',
        });
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'An error occurred. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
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
            Get In Touch
          </h2>
          <div
            className="w-20 h-1 mx-auto rounded-full mb-4"
            style={{ backgroundColor: colors.primary }}
          />
          <p
            className="text-lg"
            style={{ color: colors.textSecondary }}
          >
            Have a question or want to work together? Feel free to reach out!
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="p-8 rounded-lg shadow-lg"
          style={{
            backgroundColor: colors.cardBg,
            border: `2px solid ${colors.border}`,
          }}
        >
          {/* Name Field (floating label) */}
          <div className="mb-6 relative">
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder=" "
              className="peer w-full px-4 py-4 rounded-lg outline-none transition-all duration-300"
              style={{
                backgroundColor: colors.background,
                color: colors.text,
                border: `2px solid ${colors.border}`,
              }}
              onFocus={(e) => (e.target.style.borderColor = colors.primary)}
              onBlur={(e) => (e.target.style.borderColor = colors.border)}
            />
            <label
              htmlFor="name"
              className="absolute left-4 text-sm transition-all duration-200 pointer-events-none
                peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2
                peer-focus:top-3 peer-focus:-translate-y-0 peer-focus:scale-95"
              style={{ color: colors.textSecondary }}
            >
              Name
            </label>
          </div>

          {/* Email Field (floating label) */}
          <div className="mb-6 relative">
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder=" "
              className="peer w-full px-4 py-4 rounded-lg outline-none transition-all duration-300"
              style={{
                backgroundColor: colors.background,
                color: colors.text,
                border: `2px solid ${colors.border}`,
              }}
              onFocus={(e) => (e.target.style.borderColor = colors.primary)}
              onBlur={(e) => (e.target.style.borderColor = colors.border)}
            />
            <label
              htmlFor="email"
              className="absolute left-4 text-sm transition-all duration-200 pointer-events-none
                peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2
                peer-focus:top-3 peer-focus:-translate-y-0 peer-focus:scale-95"
              style={{ color: colors.textSecondary }}
            >
              Email
            </label>
          </div>

          {/* Message Field (floating label) */}
          <div className="mb-6 relative">
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="6"
              placeholder=" "
              className="peer w-full px-4 pt-6 pb-4 rounded-lg outline-none resize-none transition-all duration-300"
              style={{
                backgroundColor: colors.background,
                color: colors.text,
                border: `2px solid ${colors.border}`,
              }}
              onFocus={(e) => (e.target.style.borderColor = colors.primary)}
              onBlur={(e) => (e.target.style.borderColor = colors.border)}
            />
            <label
              htmlFor="message"
              className="absolute left-4 text-sm transition-all duration-200 pointer-events-none
                peer-placeholder-shown:top-3 peer-placeholder-shown:translate-y-0
                peer-focus:top-1 peer-focus:-translate-y-0 peer-focus:scale-95"
              style={{ color: colors.textSecondary }}
            >
              Message
            </label>
          </div>

          {/* Status Message */}
          {status.message && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-lg flex items-center space-x-2"
              style={{
                backgroundColor:
                  status.type === 'success'
                    ? `${colors.primary}20`
                    : '#ff444420',
                color: status.type === 'success' ? colors.primary : '#ff4444',
              }}
            >
              {status.type === 'success' ? (
                <FiCheckCircle size={20} />
              ) : (
                <FiAlertCircle size={20} />
              )}
              <span>{status.message}</span>
            </motion.div>
          )}

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 px-6 rounded-lg font-medium flex items-center justify-center space-x-2 transition-all duration-300"
            style={{
              backgroundColor: colors.primary,
              color: colors.background,
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? (
              <span>Sending...</span>
            ) : (
              <>
                <span>Send Message</span>
                <FiSend size={18} />
              </>
            )}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
