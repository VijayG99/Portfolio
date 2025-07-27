import React, { useState } from 'react';
import {
  Typography,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  Tabs,
  Tab,
  Box,
  Tooltip,
  Grid
} from '@mui/material';
import { Code, Psychology, Language } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { skills } from '../utils/constants';

const Skills = () => {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const languages = [
    { name: "English", level: "Fluent", flag: "🇺🇸" },
    { name: "Kannada", level: "Native", flag: "🇮🇳" }
  ];

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index} className="mt-6">
      {value === index && children}
    </div>
  );

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Typography variant="h2" className="gradient-text font-bold mb-4">
            Skills & Expertise
          </Typography>
          <Typography variant="h6" className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Technical proficiencies and soft skills developed through education and experience
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="shadow-xl">
            <CardContent className="p-8">
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                centered
                className="mb-6"
                indicatorColor="primary"
                textColor="primary"
              >
                <Tab
                  icon={<Code />}
                  label="Technical Skills"
                  className="font-semibold"
                />
                <Tab
                  icon={<Psychology />}
                  label="Soft Skills"
                  className="font-semibold"
                />
                <Tab
                  icon={<Language />}
                  label="Languages"
                  className="font-semibold"
                />
              </Tabs>

              {/* Technical Skills Tab */}
              <TabPanel value={tabValue} index={0}>
                <Grid container spacing={4}>
                  {skills.technical.map((skill, index) => (
                    <Grid item xs={12} md={6} key={index}>
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <Tooltip
                          title={`${skill.level}% proficiency in ${skill.name}`}
                          arrow
                          placement="top"
                        >
                          <Box className="mb-6 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">
                            <div className="flex justify-between items-center mb-3">
                              <Typography variant="h6" className="font-semibold">
                                {skill.name}
                              </Typography>
                              <Typography variant="body2" className="text-primary-600 font-bold">
                                {skill.level}%
                              </Typography>
                            </div>
                            <LinearProgress
                              variant="determinate"
                              value={skill.level}
                              className="h-3 rounded-full"
                              sx={{
                                backgroundColor: 'rgba(0,0,0,0.1)',
                                '& .MuiLinearProgress-bar': {
                                  borderRadius: '10px',
                                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                },
                              }}
                            />
                          </Box>
                        </Tooltip>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>
                
                <Box className="mt-8 p-6 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900 dark:to-secondary-900 rounded-lg">
                  <Typography variant="h6" className="mb-4 font-semibold">
                    Additional Technical Knowledge
                  </Typography>
                  <Typography variant="body2" className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    System and Network Administration, Web Development, Cloud Computing, Cybersecurity, 
                    Data Structures and Algorithms, Database Management, RESTful APIs, Redux State Management[1]
                  </Typography>
                </Box>
              </TabPanel>

              {/* Soft Skills Tab */}
              <TabPanel value={tabValue} index={1}>
                <Grid container spacing={3}>
                  {skills.soft.map((skill, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <Card className="h-full text-center p-6 hover:shadow-lg transition-shadow cursor-pointer bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
                          <Typography variant="h6" className="font-semibold text-primary-600 mb-2">
                            {skill}
                          </Typography>
                          <Typography variant="body2" className="text-gray-600 dark:text-gray-300">
                            Essential for collaborative development and problem-solving
                          </Typography>
                        </Card>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>

                <Box className="mt-8 p-6 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900 dark:to-secondary-900 rounded-lg">
                  <Typography variant="h6" className="mb-4 font-semibold">
                    Professional Strengths
                  </Typography>
                  <Typography variant="body2" className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    These soft skills enable effective collaboration with cross-functional teams, 
                    adaptability to changing project requirements, and efficient problem-solving in dynamic environments[1].
                  </Typography>
                </Box>
              </TabPanel>

              {/* Languages Tab */}
              <TabPanel value={tabValue} index={2}>
                <Grid container spacing={4} className="justify-center">
                  {languages.map((language, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.2 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <Card className="text-center p-8 hover:shadow-lg transition-all cursor-pointer bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900">
                          <Typography variant="h2" className="mb-4">
                            {language.flag}
                          </Typography>
                          <Typography variant="h5" className="font-bold text-primary-600 mb-2">
                            {language.name}
                          </Typography>
                          <Chip
                            label={language.level}
                            variant="outlined"
                            className="text-primary-600 border-primary-600"
                          />
                        </Card>
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>

                <Box className="mt-8 p-6 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900 dark:to-secondary-900 rounded-lg text-center">
                  <Typography variant="h6" className="mb-4 font-semibold">
                    Communication Skills
                  </Typography>
                  <Typography variant="body2" className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Proficient in English for technical communication and documentation, 
                    with native fluency in Kannada for local collaboration and cultural understanding[1].
                  </Typography>
                </Box>
              </TabPanel>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
