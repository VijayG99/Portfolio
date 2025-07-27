import React from 'react';
import { Typography, Card, CardContent, Stepper, Step, StepLabel, StepContent, Chip, Box } from '@mui/material';
import { School, CalendarToday, LocationOn } from '@mui/icons-material';
import { motion } from 'framer-motion';

const Education = () => {
  const educationData = [
    {
      degree: "Integrated Master of Computer Application",
      institution: "Amrita College of Computing, Mysuru",
      duration: "2019 - 2024",
      grade: "MCA",
      description: "Completed a 5-year Integrated MCA Program with strong emphasis on Software Development, Database Management, and System Design.",
      highlights: [
        "Programming Languages: Java, Python, C++, JavaScript",
        "Web Development & Cloud Computing",
        "Cybersecurity & Data Structures",
        "MERN Stack Development",
        "Algorithms & System Design"
      ],
      technologies: ["Java", "Python", "C++", "JavaScript", "MongoDB", "React.js", "Node.js", "Express.js"]
    },
    {
      degree: "12th Grade (PCMC)",
      institution: "MASVS Gurukula PU College, Mysuru",
      duration: "2017 - 2019",
      grade: "PCMC",
      description: "Studied foundational subjects related to science stream with focus on Physics, Chemistry, Mathematics, and Computer Science.",
      highlights: [
        "Strong foundation in Mathematics & Science",
        "Introduction to Computer Science concepts", 
        "Analytical and problem-solving skills development",
        "Group projects and individual assignments"
      ],
      technologies: ["Basic Programming", "Mathematics", "Physics", "Chemistry"]
    },
    {
      degree: "10th Grade (SSLC)",
      institution: "Vishwamanava High School, Mysuru",
      duration: "2017",
      grade: "SSLC",
      description: "Basic high school education with comprehensive curriculum covering all fundamental subjects.",
      highlights: [
        "Certified by KSEEB SSLC State Board",
        "Strong academic foundation",
        "School ethics and standards adherence",
        "All-round development focus"
      ],
      technologies: ["Basic Computer Skills", "Mathematics", "Science"]
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Typography variant="h2" className="gradient-text font-bold mb-4">
            Education
          </Typography>
          <Typography variant="h6" className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Academic journey and continuous learning in computer science and technology
          </Typography>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <Stepper orientation="vertical" className="bg-transparent">
            {educationData.map((edu, index) => (
              <Step key={index} active={true} completed={true}>
                <StepLabel
                  icon={<School className="text-primary-500" />}
                  className="mb-4"
                >
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                    viewport={{ once: true }}
                  >
                    <Typography variant="h5" className="font-bold text-primary-600">
                      {edu.degree}
                    </Typography>
                    <Typography variant="subtitle1" className="text-gray-600 dark:text-gray-300">
                      {edu.institution}
                    </Typography>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center space-x-1">
                        <CalendarToday fontSize="small" className="text-gray-500" />
                        <Typography variant="body2" className="text-gray-500">
                          {edu.duration}[1]
                        </Typography>
                      </div>
                      <div className="flex items-center space-x-1">
                        <LocationOn fontSize="small" className="text-gray-500" />
                        <Typography variant="body2" className="text-gray-500">
                          Mysuru
                        </Typography>
                      </div>
                    </div>
                  </motion.div>
                </StepLabel>

                <StepContent>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.3 }}
                    viewport={{ once: true }}
                  >
                    <Card className="shadow-xl hover:shadow-2xl transition-shadow duration-300 mb-6">
                      <CardContent className="p-6">
                        <Typography variant="body1" className="mb-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                          {edu.description}
                        </Typography>

                        <Typography variant="h6" className="mb-3 font-semibold">
                          Key Highlights
                        </Typography>
                        <Box className="mb-4">
                          {edu.highlights.map((highlight, highlightIndex) => (
                            <Typography
                              key={highlightIndex}
                              variant="body2"
                              className="mb-2 text-gray-600 dark:text-gray-300 flex items-start"
                            >
                              <span className="inline-block w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                              {highlight}
                            </Typography>
                          ))}
                        </Box>

                        <Typography variant="h6" className="mb-3 font-semibold">
                          Technologies & Subjects
                        </Typography>
                        <div className="flex flex-wrap gap-2">
                          {edu.technologies.map((tech, techIndex) => (
                            <Chip
                              key={techIndex}
                              label={tech}
                              variant="outlined"
                              className="hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors"
                            />
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </StepContent>
              </Step>
            ))}
          </Stepper>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <Card className="shadow-xl bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900 dark:to-secondary-900">
            <CardContent className="p-8 text-center">
              <Typography variant="h5" className="mb-4 font-bold">
                Continuous Learning
              </Typography>
              <Typography variant="body1" className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Beyond formal education, I continuously update my skills through online courses, 
                workshops, and hands-on projects to stay current with emerging technologies and industry best practices.
              </Typography>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
