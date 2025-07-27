import React, { useState } from 'react';
import {
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Snackbar,
  Alert,
  IconButton,
  Box
} from '@mui/material';
import {
  Email,
  Phone,
  LocationOn,
  LinkedIn,
  GitHub,
  Send,
  ContentCopy
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { personalInfo } from '../utils/constants';

const Contact = () => {
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const contactInfo = [
    {
      icon: <Email className="text-primary-500" />,
      label: "Email",
      value: personalInfo.email,
      link: `mailto:${personalInfo.email}`
    },
    {
      icon: <Phone className="text-primary-500" />,
      label: "Phone",
      value: personalInfo.phone,
      link: `tel:${personalInfo.phone}`
    },
    {
      icon: <LocationOn className="text-primary-500" />,
      label: "Location",
      value: personalInfo.address,
      link: null
    },
    {
      icon: <LinkedIn className="text-primary-500" />,
      label: "LinkedIn",
      value: "LinkedIn Profile",
      link: personalInfo.linkedin
    }
  ];

  const onSubmit = (data) => {
    // Simulate form submission
    console.log('Form submitted:', data);
    setSnackbar({
      open: true,
      message: 'Message sent successfully! I\'ll get back to you soon.',
      severity: 'success'
    });
    reset();
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setSnackbar({
      open: true,
      message: 'Copied to clipboard!',
      severity: 'info'
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Typography variant="h2" className="gradient-text font-bold mb-4">
            Get In Touch
          </Typography>
          <Typography variant="h6" className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Let's connect and discuss opportunities, projects, or collaborations
          </Typography>
        </motion.div>

        <Grid container spacing={8}>
          {/* Contact Form */}
          <Grid item xs={12} lg={7}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="shadow-xl">
                <CardContent className="p-8">
                  <Typography variant="h4" className="mb-6 font-bold text-primary-600">
                    Send Message
                  </Typography>
                  
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Your Name"
                          variant="outlined"
                          {...register('name', { required: 'Name is required' })}
                          error={!!errors.name}
                          helperText={errors.name?.message}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Email Address"
                          type="email"
                          variant="outlined"
                          {...register('email', { 
                            required: 'Email is required',
                            pattern: {
                              value: /^\S+@\S+$/i,
                              message: 'Invalid email address'
                            }
                          })}
                          error={!!errors.email}
                          helperText={errors.email?.message}
                        />
                      </Grid>
                    </Grid>
                    
                    <TextField
                      fullWidth
                      label="Subject"
                      variant="outlined"
                      {...register('subject', { required: 'Subject is required' })}
                      error={!!errors.subject}
                      helperText={errors.subject?.message}
                    />
                    
                    <TextField
                      fullWidth
                      label="Your Message"
                      multiline
                      rows={6}
                      variant="outlined"
                      {...register('message', { required: 'Message is required' })}
                      error={!!errors.message}
                      helperText={errors.message?.message}
                    />
                    
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      startIcon={<Send />}
                      className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 py-3 px-8"
                      fullWidth
                    >
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>

          {/* Contact Information */}
          <Grid item xs={12} lg={5}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="shadow-xl h-full">
                <CardContent className="p-8">
                  <Typography variant="h4" className="mb-6 font-bold text-primary-600">
                    Contact Information
                  </Typography>
                  
                  <List>
                    {contactInfo.map((info, index) => (
                      <ListItem key={index} className="px-0 py-3">
                        <ListItemIcon>
                          {info.icon}
                        </ListItemIcon>
                        <ListItemText
                          primary={info.label}
                          secondary={
                            <div className="flex items-center justify-between">
                              <Typography
                                component={info.link ? "a" : "span"}
                                href={info.link || undefined}
                                target={info.link && info.link.startsWith('http') ? "_blank" : undefined}
                                rel={info.link && info.link.startsWith('http') ? "noopener noreferrer" : undefined}
                                className={`${
                                  info.link 
                                    ? 'text-primary-600 hover:text-primary-800 hover:underline cursor-pointer' 
                                    : 'text-gray-600 dark:text-gray-300'
                                } text-sm font-medium`}
                              >
                                {info.value}[1]
                              </Typography>
                              {(info.label === 'Email' || info.label === 'Phone') && (
                                <IconButton
                                  size="small"
                                  onClick={() => copyToClipboard(info.value)}
                                  className="ml-2"
                                >
                                  <ContentCopy fontSize="small" />
                                </IconButton>
                              )}
                            </div>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>

                  <Box className="mt-8 p-6 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900 dark:to-secondary-900 rounded-lg">
                    <Typography variant="h6" className="mb-3 font-semibold">
                      Let's Connect!
                    </Typography>
                    <Typography variant="body2" className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                      I'm always interested in discussing new opportunities, innovative projects, 
                      or potential collaborations in software development.
                    </Typography>
                    <div className="flex space-x-4">
                      <IconButton
                        component="a"
                        href={personalInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary-500 text-white hover:bg-primary-600"
                      >
                        <LinkedIn />
                      </IconButton>
                      <IconButton
                        component="a"
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-gray-800 text-white hover:bg-gray-900"
                      >
                        <GitHub />
                      </IconButton>
                    </div>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        </Grid>

        {/* Google Maps Embed */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <Card className="shadow-xl">
            <CardContent className="p-0">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3897.962!2d76.6413!3d12.3051!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDE4JzE4LjQiTiA3NsKwMzgnMjguNyJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
                className="rounded-lg"
              ></iframe>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </section>
  );
};

export default Contact;
