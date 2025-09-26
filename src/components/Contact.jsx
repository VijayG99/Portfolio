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
      value: "Mysore,Karnataka,India",
      link: null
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
        </motion.div>

        {/* Use Tailwind Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
             <Card className="shadow-xl p-6 w-full h-full">
              <CardContent className="flex flex-col h-full"> 
                <div className= "flex justify-start mb-6">
                <Typography variant="h6" className="mb-6 font-semibold text-primary-600">
                  Let's Connect
                </Typography>
                </div>
                <Typography variant="body2" className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  I'm always open to new opportunities, collaborations, and interesting projects.
                  Feel free to reach out if you have any questions or just want to say hello!
                </Typography>
              <div className="mt-auto pt-16">
                <List>
                  {contactInfo.map((info, index) => (
                    <ListItem key={index} className="px-0 py-3">
                      <ListItemIcon>{info.icon}</ListItemIcon>
                      <ListItemText
                        primary={info.label}
                        secondary={
                          <div className="flex items-center justify-between">
                            <Typography
                              component={info.link ? "a" : "span"}
                              href={info.link || undefined}
                              target={info.link?.startsWith("http") ? "_blank" : undefined}
                              rel={info.link?.startsWith("http") ? "noopener noreferrer" : undefined}
                              className={`${
                                info.link
                                  ? "text-primary-600 hover:text-primary-800 hover:underline cursor-pointer"
                                  : "text-gray-600 dark:text-gray-300"
                              } text-sm font-medium`}
                            >
                              {info.value}
                            </Typography>
                            {(info.label === "Email" || info.label === "Phone") && (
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
              </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
             <Card className="shadow-xl p-6 w-full h-full">
              <CardContent>
                <div className="flex justify-start mb-6">
                  <Typography variant="h6" className="font-bold text-primary-600">
                    Send Message
                  </Typography>
                </div>
            


                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField
                      fullWidth
                      label="Your Name"
                      variant="outlined"
                      {...register("name", { required: "Name is required" })}
                      error={!!errors.name}
                      helperText={errors.name?.message}
                    />
                    <TextField
                      fullWidth
                      label="Email Address"
                      type="email"
                      variant="outlined"
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: "Invalid email address",
                        },
                      })}
                      error={!!errors.email}
                      helperText={errors.email?.message}
                    />
                  </div>

                  <TextField
                    fullWidth
                    label="Subject"
                    variant="outlined"
                    {...register("subject", { required: "Subject is required" })}
                    error={!!errors.subject}
                    helperText={errors.subject?.message}
                  />

                  <TextField
                    fullWidth
                    label="Your Message"
                    multiline
                    rows={6}
                    variant="outlined"
                    {...register("message", { required: "Message is required" })}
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
        </div>
      </div>

      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </section>

  );
};

export default Contact;
