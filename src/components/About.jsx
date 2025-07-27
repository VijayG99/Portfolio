import React from 'react';
import { Typography, Card, CardContent, Box, Chip } from '@mui/material';
import { Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot } from '@mui/lab';
import { School, Work, Person } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { personalInfo, skills } from '../utils/constants';

const About = () => {
  const milestones = [
    {
      year: '2024',
      title: 'MCA Graduate',
      description: 'Completed Integrated Master of Computer Application',
      icon: <School />,
    },
    {
      year: '2024-2025',
      title: 'Frontend Developer Intern',
      description: 'Currently working at Epixable Academy',
      icon: <Work />,
    },
    {
      year: '2024',
      title: 'Chess Cloud App',
      description: 'Developed cloud-based chess platform',
      icon: <Person />,
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Typography variant="h2" className="gradient-text font-bold mb-4">
            About Me
          </Typography>
          <Typography variant="h6" className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Passionate MCA graduate with expertise in modern web technologies and a drive for solving complex problems
          </Typography>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="h-full shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <CardContent className="p-8">
                <Typography variant="h4" className="mb-6 font-bold text-primary-600">
                  My Journey
                </Typography>
                
                <Typography variant="body1" className="mb-6 text-gray-600 dark:text-gray-300 leading-relaxed">
                  {personalInfo.summary}[1]
                </Typography>

                <Typography variant="body1" className="mb-6 text-gray-600 dark:text-gray-300 leading-relaxed">
                  With a strong foundation in software development, database management, and system design, 
                  I've gained comprehensive understanding of programming languages such as Java, Python, C++, and JavaScript[1].
                </Typography>

                <Box className="mb-6">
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

                <Typography variant="body1" className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  I specialize in web development, cloud computing, cybersecurity, data structures, and algorithms[1]. 
                  My experience includes developing user-friendly web applications using the MERN stack and implementing 
                  responsive UI components for enhanced user experience.
                </Typography>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="h-full shadow-xl hover:shadow-2xl transition-shadow duration-300">
              <CardContent className="p-8">
                <Typography variant="h4" className="mb-6 font-bold text-primary-600">
                  Key Milestones
                </Typography>
                
                <Timeline>
                  {milestones.map((milestone, index) => (
                    <TimelineItem key={index}>
                      <TimelineSeparator>
                        <TimelineDot className="bg-primary-500">
                          {milestone.icon}
                        </TimelineDot>
                        {index < milestones.length - 1 && <TimelineConnector />}
                      </TimelineSeparator>
                      <TimelineContent>
                        <Card className="ml-4 mb-4 bg-gray-50 dark:bg-gray-800">
                          <CardContent className="p-4">
                            <Typography variant="caption" className="text-primary-600 font-semibold">
                              {milestone.year}
                            </Typography>
                            <Typography variant="h6" className="font-semibold mb-1">
                              {milestone.title}
                            </Typography>
                            <Typography variant="body2" className="text-gray-600 dark:text-gray-300">
                              {milestone.description}
                            </Typography>
                          </CardContent>
                        </Card>
                      </TimelineContent>
                    </TimelineItem>
                  ))}
                </Timeline>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
