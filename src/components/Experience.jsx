import React, { useState } from 'react';
import {
  Typography,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  LinearProgress,
  Box
} from '@mui/material';
import { ExpandMore, CheckCircle, Work, CalendarToday, LocationOn } from '@mui/icons-material';
import { motion } from 'framer-motion';

const Experience = () => {
  const [expanded, setExpanded] = useState('panel1');

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const experience = {
    title: "Frontend Developer Intern",
    company: "Epixable Academy",
    duration: "Dec 2024 - May 2025",
    location: "Mysuru",
    description: "Currently working as a Frontend Developer Intern, gaining hands-on experience in modern web development technologies and practices.",
    achievements: [
      "Developed and maintained user-friendly web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js)",
      "Implemented responsive UI components and optimized application performance for enhanced user experience",
      "Collaborated with backend developers and designers to ensure seamless functionality and feature enhancements",
      "Integrated RESTful APIs and managed complex state handling using Redux",
      "Gained hands-on experience in debugging, testing, and deploying web applications"
    ],
    technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "Redux", "RESTful APIs"],
    skills: [
      { name: "Frontend Development", progress: 90 },
      { name: "React.js", progress: 85 },
      { name: "State Management", progress: 80 },
      { name: "API Integration", progress: 85 },
      { name: "Performance Optimization", progress: 75 },
    ]
  };

  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Typography variant="h2" className="gradient-text font-bold mb-4">
            Work Experience
          </Typography>
          <Typography variant="h6" className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Professional journey and hands-on experience in software development
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Accordion
            expanded={expanded === 'panel1'}
            onChange={handleChange('panel1')}
            className="shadow-xl hover:shadow-2xl transition-shadow duration-300"
          >
            <AccordionSummary
              expandIcon={<ExpandMore />}
              className="hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <div className="flex items-center space-x-4 w-full">
                <Work className="text-primary-500" />
                <div className="flex-grow">
                  <Typography variant="h5" className="font-bold text-primary-600">
                    {experience.title}
                  </Typography>
                  <Typography variant="subtitle1" className="text-gray-600 dark:text-gray-300">
                    {experience.company}
                  </Typography>
                  <div className="flex items-center space-x-4 mt-1">
                    <div className="flex items-center space-x-1">
                      <CalendarToday fontSize="small" className="text-gray-500" />
                      <Typography variant="body2" className="text-gray-500">
                        {experience.duration}[1]
                      </Typography>
                    </div>
                    <div className="flex items-center space-x-1">
                      <LocationOn fontSize="small" className="text-gray-500" />
                      <Typography variant="body2" className="text-gray-500">
                        {experience.location}
                      </Typography>
                    </div>
                  </div>
                </div>
              </div>
            </AccordionSummary>
            
            <AccordionDetails className="bg-gray-50 dark:bg-gray-800">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <Typography variant="body1" className="mb-6 text-gray-600 dark:text-gray-300 leading-relaxed">
                    {experience.description}
                  </Typography>

                  <Typography variant="h6" className="mb-4 font-semibold">
                    Key Achievements
                  </Typography>
                  <List>
                    {experience.achievements.map((achievement, index) => (
                      <ListItem key={index} className="px-0">
                        <ListItemIcon>
                          <CheckCircle className="text-primary-500" />
                        </ListItemIcon>
                        <ListItemText
                          primary={achievement}
                          className="text-gray-600 dark:text-gray-300"
                        />
                      </ListItem>
                    ))}
                  </List>

                  <Typography variant="h6" className="mt-6 mb-4 font-semibold">
                    Technologies Used
                  </Typography>
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech, index) => (
                      <Chip
                        key={index}
                        label={tech}
                        variant="filled"
                        className="bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200"
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <Typography variant="h6" className="mb-4 font-semibold">
                    Skills Development
                  </Typography>
                  {experience.skills.map((skill, index) => (
                    <Box key={index} className="mb-6">
                      <div className="flex justify-between items-center mb-2">
                        <Typography variant="body2" className="font-medium">
                          {skill.name}
                        </Typography>
                        <Typography variant="body2" className="text-primary-600">
                          {skill.progress}%
                        </Typography>
                      </div>
                      <LinearProgress
                        variant="determinate"
                        value={skill.progress}
                        className="h-2 rounded-full"
                      />
                    </Box>
                  ))}
                </div>
              </div>
            </AccordionDetails>
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <Card className="shadow-xl bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900 dark:to-secondary-900">
            <CardContent className="p-8 text-center">
              <Typography variant="h5" className="mb-4 font-bold">
                Looking for Opportunities
              </Typography>
              <Typography variant="body1" className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Currently seeking challenging positions in software development where I can contribute to 
                innovative projects and continue growing my technical expertise in modern web technologies.
              </Typography>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
