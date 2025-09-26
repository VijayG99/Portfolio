import React, { useEffect, useRef } from 'react';
import { Typography, Button, Avatar, Box,IconButton } from '@mui/material';
import { Download, Email,LinkedIn, GitHub  } from '@mui/icons-material';
import { motion } from 'framer-motion';
import Typed from 'typed.js'; // Changed to typed.js
import { Link } from 'react-scroll';
import { personalInfo } from '../utils/constants';


const Hero = () => {
  const canvasRef = useRef(null);
  const typedRef = useRef(null); // Add ref for typed element

  useEffect(() => {
    // Typed.js initialization
    const typed = new Typed(typedRef.current, {
      strings: [
        'React JS Developer',
        'MERN Stack Developer', 
        'Java Programmer',
        'Python Developer',
        'Problem Solver'
      ],
      typeSpeed: 100,
      backSpeed: 50,
      loop: true
    });

    return () => {
      typed.destroy(); // Cleanup
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(102, 126, 234, 0.1)';
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: -1 }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <Avatar
            src="/api/placeholder/200/200"
            alt={personalInfo.name}
            className="w-32 h-32 mx-auto mb-6 float-animation border-4 border-primary-500 shadow-2xl"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Typography
            variant="h1"
            className="gradient-text font-bold text-4xl md:text-6xl lg:text-7xl mb-4"
          >
            {personalInfo.name}
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-6"
        >
          <Typography variant="h4" className="text-gray-600 dark:text-gray-300 mb-4">
            {personalInfo.title}
          </Typography>
          
          <Typography variant="h5" className="text-primary-600 dark:text-primary-400 font-medium">
            <span ref={typedRef}></span> {/* Changed to span with ref */}
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-8"
        >
          <Typography
            variant="body1"
            className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            {personalInfo.summary}
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col items-center gap-4 justify-center"
        >
          {/* Buttons Row */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              component={Link}
              to="projects"
              spy={true}
              smooth={true}
              offset={-70}
              variant="contained"
              size="large"
              className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              View Projects
            </Button>

            <Button
              component={Link}
              to="contact"
              spy={true}
              smooth={true}
              offset={-70}
              variant="outlined"
              size="large"
              startIcon={<Email />}
              className="border-2 hover:bg-primary-50 dark:hover:bg-primary-900 transform hover:scale-105 transition-all duration-300"
            >
              Contact Me
            </Button>
          </div>
          {/* Social Icons Row */}
          <div className="flex flex-row gap-2 justify-center mt-4">
            <IconButton
              component="a"
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-800 text-white hover:bg-gray-900"
              aria-label="GitHub"
              size="large"
            >
              <GitHub fontSize="inherit" />
            </IconButton>
            <IconButton
              component="a"
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-500 text-white hover:bg-primary-600"
              aria-label="LinkedIn"
              size="large"
            >
              <LinkedIn style={{fontSize:'2.5rem'}} />
            </IconButton>
          </div>
        </motion.div>

      </div>                             
    </section>
  );
};

export default Hero;
