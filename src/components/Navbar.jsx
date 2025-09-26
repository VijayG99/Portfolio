import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Switch,
  Box,
  useMediaQuery,
  useTheme as useMuiTheme
} from '@mui/material';
import { Menu as MenuIcon, Close, DarkMode, LightMode } from '@mui/icons-material';
import { Link } from 'react-scroll';
import { useTheme } from '../contexts/ThemeContext';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();
  const muiTheme = useMuiTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));

  const navItems = [
    { name: 'Home', to: 'hero' },
    { name: 'About', to: 'about' },
    { name: 'Experience', to: 'experience' },
    { name: 'Education', to: 'education' },
    { name: 'Projects', to: 'projects' },
    { name: 'Skills', to: 'skills' },
    { name: 'Contact', to: 'contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <>
      <AppBar 
        position="fixed" 
        className={`transition-all duration-300 ${
          scrolled ? 'backdrop-blur-md bg-opacity-90' : 'bg-opacity-95'
        }`}
        elevation={scrolled ? 4 : 0}
        sx={{
        bgcolor: 'background.paper',
        borderBottom: (t) => `1px solid ${t.palette.divider}`,
        color: 'text.primary', // key: define text color explicitly on the bar
      }}
      >
        <Toolbar className="w-full mx-auto justify-between px-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Typography 
              variant="h6" 
              component={Link}
              to="hero"
              spy={true}
              smooth={true}
              className="gradient-text font-bold cursor-pointer text-2xl"
            >
              VIJAY G
            </Typography>
          </motion.div>

          <Box sx={{ flexGrow:1 }} />
        
          {!isMobile && (
            <Box className="flex items-center space-x-2">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Button
                    component={Link}
                    to={item.to}
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                    className="text-inherit hover:bg-white hover:bg-opacity-10 transition-all duration-300"
                  >
                    {item.name}
                  </Button>
                </motion.div>
              ))}
            </Box>
          )}

          <IconButton onClick={toggleDarkMode} color="inherit" className="ml-2">
            {darkMode ? <LightMode /> : <DarkMode />}
          </IconButton>

          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              className="ml-2"
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        className="md:hidden"
      >
        <Box
          className="w-64 h-full bg-background"
          onClick={handleDrawerToggle}
        >
          <Box className="flex justify-end p-4">
            <IconButton onClick={handleDrawerToggle}>
              <Close />
            </IconButton>
          </Box>
          <List>
            {navItems.map((item) => (
              <ListItem key={item.name} button>
                <ListItemText>
                  <Link
                    to={item.to}
                    spy={true}
                    smooth={true}
                    offset={-70}
                    duration={500}
                    onClick={handleDrawerToggle}
                    className="cursor-pointer block w-full py-2"
                  >
                    {item.name}
                  </Link>
                </ListItemText>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
