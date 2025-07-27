import React from 'react';
import { Typography, Card, CardContent, Grid } from '@mui/material';
import { 
  MenuBook, 
  Movie, 
  MusicNote, 
  CameraAlt, 
  FlightTakeoff,
  Palette 
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { hobbies } from '../utils/constants';

const Hobbies = () => {
  const hobbyIcons = {
    "Reading Books": <MenuBook className="text-4xl text-primary-500" />,
    "Watching Movies": <Movie className="text-4xl text-primary-500" />,
    "Listening to Music": <MusicNote className="text-4xl text-primary-500" />,
    "Photography": <CameraAlt className="text-4xl text-primary-500" />,
    "Travelling": <FlightTakeoff className="text-4xl text-primary-500" />
  };

  const hobbyDescriptions = {
    "Reading Books": "Exploring diverse genres to expand knowledge and imagination",
    "Watching Movies": "Appreciating storytelling and cinematography across cultures",
    "Listening to Music": "Finding inspiration and relaxation through various musical styles",
    "Photography": "Capturing moments and exploring creative visual perspectives",
    "Travelling": "Discovering new places, cultures, and experiences"
  };

  const hobbyColors = {
    "Reading Books": "from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800",
    "Watching Movies": "from-red-100 to-red-200 dark:from-red-900 dark:to-red-800",
    "Listening to Music": "from-purple-100 to-purple-200 dark:from-purple-900 dark:to-purple-800",
    "Photography": "from-green-100 to-green-200 dark:from-green-900 dark:to-green-800",
    "Travelling": "from-yellow-100 to-yellow-200 dark:from-yellow-900 dark:to-yellow-800"
  };

  return (
    <section id="hobbies" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Typography variant="h2" className="gradient-text font-bold mb-4">
            Hobbies & Interests
          </Typography>
          <Typography variant="h6" className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Personal interests that inspire creativity and maintain work-life balance
          </Typography>
        </motion.div>

        <Grid container spacing={4}>
          {hobbies.map((hobby, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="h-full"
              >
                <Card className={`h-full shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer bg-gradient-to-br ${hobbyColors[hobby]}`}>
                  <CardContent className="p-8 text-center">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="mb-6"
                    >
                      {hobbyIcons[hobby]}
                    </motion.div>
                    
                    <Typography variant="h5" className="font-bold text-gray-800 dark:text-gray-100 mb-4">
                      {hobby}
                    </Typography>
                    
                    <Typography variant="body2" className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {hobbyDescriptions[hobby]}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="shadow-xl bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900 dark:to-secondary-900">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <Palette className="text-6xl text-primary-500 mb-4" />
                <Typography variant="h4" className="font-bold mb-4">
                  Creative Balance
                </Typography>
              </div>
              
              <Grid container spacing={6}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" className="font-semibold mb-3 text-primary-600">
                    Why These Hobbies Matter
                  </Typography>
                  <Typography variant="body1" className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    These diverse interests contribute to my personal and professional growth by enhancing creativity, 
                    cultural awareness, and providing fresh perspectives that I bring to my work in technology[1].
                  </Typography>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" className="font-semibold mb-3 text-primary-600">
                    Skills Transfer
                  </Typography>
                  <Typography variant="body1" className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    Photography enhances attention to detail, reading improves analytical thinking, 
                    and traveling broadens problem-solving approaches - all valuable in software development.
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Hobbies;
