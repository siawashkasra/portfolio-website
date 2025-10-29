import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, MessageCircle } from 'lucide-react';

const ContactSlide: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <Mail size={28} />,
      title: 'Email',
      value: 'alex.chen@example.com',
      link: 'mailto:alex.chen@example.com'
    },
    {
      icon: <Phone size={28} />,
      title: 'Phone',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: <MapPin size={28} />,
      title: 'Location',
      value: 'San Francisco, CA',
      link: '#'
    }
  ];

  const socialLinks = [
    {
      icon: <Github size={28} />,
      name: 'GitHub',
      url: 'https://github.com',
      color: 'hover:bg-gray-800'
    },
    {
      icon: <Linkedin size={28} />,
      name: 'LinkedIn',
      url: 'https://linkedin.com',
      color: 'hover:bg-blue-600'
    },
    {
      icon: <Twitter size={28} />,
      name: 'Twitter',
      url: 'https://twitter.com',
      color: 'hover:bg-sky-500'
    }
  ];

  return (
    <div className="w-full h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-8 relative z-10">
        <motion.h2
          className="text-5xl md:text-6xl font-black text-center mb-16"
          style={{ color: '#2c2c2c' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Let's{' '}
          <span className="gradient-text">Connect</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            className="glass p-8 rounded-3xl"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <MessageCircle className="text-pink-500" size={32} />
              <h3 className="text-2xl font-black" style={{ color: '#2c2c2c' }}>
                Send a Message
              </h3>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                  className="w-full px-6 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-pink-500 transition-colors duration-300 text-gray-700"
                />
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                  className="w-full px-6 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-pink-500 transition-colors duration-300 text-gray-700"
                />
              </div>

              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-6 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-pink-500 transition-colors duration-300 resize-none text-gray-700"
                />
              </div>

              <motion.button
                type="submit"
                className="w-full btn btn-primary flex items-center justify-center gap-3 text-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send size={24} />
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info & Social */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            {/* Contact Information */}
            <div className="glass p-8 rounded-3xl">
              <h3 className="text-2xl font-black mb-6" style={{ color: '#2c2c2c' }}>
                Get in Touch
              </h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={info.title}
                    href={info.link}
                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-pink-50 transition-colors duration-300 group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <div className="text-pink-500 group-hover:text-pink-600">
                      {info.icon}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">{info.title}</p>
                      <p className="text-gray-600">{info.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="glass p-8 rounded-3xl">
              <h3 className="text-2xl font-black mb-6" style={{ color: '#2c2c2c' }}>
                Follow Me
              </h3>
              
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 bg-white rounded-2xl text-gray-700 ${social.color} hover:text-white transition-all duration-300 shadow-lg`}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <motion.div
              className="card-pink p-8 rounded-3xl text-white text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
            >
              <h3 className="text-xl font-black mb-4">
                Ready to Start a Project?
              </h3>
              <p className="mb-6 opacity-90">
                Let's create something amazing together. I'm always excited to work on new challenges!
              </p>
              <motion.button
                className="btn bg-white text-pink-500 hover:bg-gray-100"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule a Call
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <motion.div
        className="absolute top-20 right-20 w-40 h-40 rounded-full opacity-5"
        style={{ background: 'linear-gradient(135deg, #e91e63 0%, #f06292 100%)' }}
        animate={{
          rotate: [0, 360],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

export default ContactSlide;