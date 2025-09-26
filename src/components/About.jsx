import React from 'react';
import { Typography, Card, CardContent, Box, Chip,CardMedia } from '@mui/material';
import { School, Work, Person } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { personalInfo, skills } from '../utils/constants';

const About = () => {

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="justify-center text-center mb-16"
        >
          <Typography variant="h2" className="gradient-text font-bold mb-4">
            About Me
          </Typography>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false }}
          >
           <Card className="h-full shadow-xl hover:shadow-2xl transition-shadow duration-300 rounded-full overflow-hidden">
              <CardMedia
                component="img"
                image="/src/assets/Vi1colorpop.jpg"  
                alt="Key Milestones"
                 className="w-full h-96 object-cover transition duration-500 hover:grayscale"
                sx={{ height: 600}} 
              />
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="h-full shadow-xl hover:shadow-2xl transition-shadow duration-300 pt-10">
              <CardContent className="p-8">
                <Typography variant="h4" className="mb-6 font-bold text-primary-600">
                  My Journey
                </Typography>

                <Typography variant="body1" className="mb-6 text-gray-600 dark:text-gray-300 leading-relaxed text-justify">
                  {personalInfo.summary}
                </Typography>

                <Typography variant="body1" className="mb-6 pt-2 text-gray-600 dark:text-gray-300 leading-relaxed text-justify">
                  With a strong foundation in software development, database management and system design,
                  I've gained comprehensive understanding of programming languages such as Java,Python,React JS sand JavaScript.
                </Typography>

                <Typography variant="body1" className="text-gray-600 pt-2 dark:text-gray-300 leading-relaxed text-justify">
                  I specialize in web development, cloud computing, cybersecurity and algorithms.
                  My experience includes developing user-friendly web applications using the MERN stack and implementing
                  responsive UI components for enhanced user experience.
                </Typography>

                <Box className="mb-6 pt-2">
                  <Typography variant="h6" className="mb-3 font-semibold">
                    Core Strengths
                  </Typography>
                  <div className="flex flex-wrap gap-2">
                    {skills.soft.map((skill, index) => (
                      <Chip
                        key={index}
                        label={skill}
                        variant="outlined"
                        className="hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors"
                      />
                    ))}
                  </div>
                </Box>
              </CardContent>
            </Card>
          </motion.div>


        </div>
      </div>
    </section>
  );
};

export default About;
