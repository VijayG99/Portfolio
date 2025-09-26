import React, { useState } from 'react';
import {
  Typography,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Button,
  Chip,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box
} from '@mui/material';
import { GitHub, Launch, CheckCircle, Close, FilterList } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { projects } from '../utils/constants';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(false);

  const allTechnologies = [...new Set(projects.flatMap(project => project.technologies))];
  const filters = ['All', ...allTechnologies];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.technologies.includes(filter));

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Typography variant="h2" className="gradient-text font-bold mb-4">
            Projects
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <FormControl className="min-w-48">
            <InputLabel>Filter by Technology</InputLabel>
            <Select
              value={filter}
              label="Filter by Technology"
              onChange={(e) => setFilter(e.target.value)}
              startAdornment={<FilterList className="mr-2" />}
            >
              {filters.map((filterOption) => (
                <MenuItem key={filterOption} value={filterOption}>
                  {filterOption}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </motion.div>

       <Box className="flex flex-wrap gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="flex-grow basis-[30%] min-w-[300px] max-w-[400px]"
            >
              <Card className="flex flex-col h-full w-full shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden">
              {project.imageUrl && (
                <CardMedia
                  component="img"
                  image={project.imageUrl}
                  alt={project.imageAlt || project.title}
                  sx={{
                    height: 180,// adjust as needed
                    objectFit: 'cover',
                  }}
                />
              )}

              <CardContent className="p-6 flex-grow flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <Typography variant="h3" className="text-4xl">
                    
                  </Typography>
                  <Chip
                    label={project.year}
                    variant="outlined"
                    className="text-primary-600 border-primary-600"
                  />
                </div>

                {/* Title */}
                <Typography variant="h5" className="mb-3 font-bold text-primary-600">
                  {project.title}
                </Typography>

                {/* Description */}
                <Typography variant="body2" className="mb-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                  {project.description}
                </Typography>

                {/* Technologies */}
                <Box className="mb-4">
                  <Typography variant="subtitle2" className="mb-2 font-semibold">
                    Technologies:
                  </Typography>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech, techIndex) => (
                      <Chip
                        key={techIndex}
                        label={tech}
                        size="small"
                        variant="filled"
                        className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                      />
                    ))}
                  </div>
                </Box>
              </CardContent>

              {/* Actions */}
              <CardActions className="p-6 pt-0 mt-auto">
                <Button
                  onClick={() => handleProjectClick(project)}
                  variant="contained"
                  className="bg-primary-500 hover:bg-primary-600 text-white flex-grow"
                >
                  View Details
                </Button>
                <Button
                  startIcon={<GitHub />}
                  variant="outlined"
                  className="border-gray-300 text-gray-600 hover:bg-gray-50"
                  onClick={() => project.codeUrl && window.open(project.codeUrl, '_blank')}
                >
                  Code
                </Button>
              </CardActions>
            </Card>

            </motion.div>
          ))}
        </Box>


        {/* Project Detail Modal */}
        <Dialog
          open={open}
          onClose={handleClose}
          maxWidth="md"
          fullWidth
          className="backdrop-blur-sm"
        >
          {selectedProject && (
            <>
              <DialogTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div>
                    <Typography variant="h5" className="font-bold">
                      {selectedProject.title}
                    </Typography>
                    <Typography variant="subtitle1" className="text-gray-600">
                      {selectedProject.year}
                    </Typography>
                  </div>
                </div>
                <Button onClick={handleClose} className="min-w-0 p-2">
                  <Close />
                </Button>
              </DialogTitle>

              <DialogContent>
                <Typography variant="body1" className="mb-6 text-gray-600 dark:text-gray-300 leading-relaxed">
                  {selectedProject.description}
                </Typography>

                <Typography variant="h6" className="mb-3 font-semibold">
                  Key Features
                </Typography>
                <List className="mb-6">
                  {selectedProject.features.map((feature, index) => (
                    <ListItem key={index} className="px-0">
                      <ListItemIcon>
                        <CheckCircle className="text-primary-500" />
                      </ListItemIcon>
                      <ListItemText
                        primary={feature}
                        className="text-gray-600 dark:text-gray-300"
                      />
                    </ListItem>
                  ))}
                </List>

                <Typography variant="h6" className="mb-3 font-semibold">
                  Technologies Used
                </Typography>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.technologies.map((tech, index) => (
                    <Chip
                      key={index}
                      label={tech}
                      variant="filled"
                      className="bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200"
                    />
                  ))}
                </div>
              </DialogContent>

              <DialogActions className="p-6">
                <Button
                  startIcon={<GitHub />}
                  variant="outlined"
                  className="mr-2"
                >
                  View Code
                </Button>
                <Button
                  startIcon={<Launch />}
                  variant="contained"
                  className="bg-primary-500 hover:bg-primary-600"
                >
                  Live Demo
                </Button>
              </DialogActions>
            </>
          )}
        </Dialog>
      </div>
    </section>
  );
};

export default Projects;
