
export const personalInfo = {
  name: "Vijay G",
  title: "MCA Graduate & Frontend Developer",
  email: "vijay999viji@gmail.com",
  phone: "9964814511",
  address: "#577 EWS, 2nd Stage, Kuvempunagar, Mysore-23",
  linkedin: "http://linkedin.com/in/vijay-g-787189286",
  github:"https://github.com/VijayG99",
  summary: "MCA Graduate seeking to use skills in the best possible way to achieve company's goal and solve problems in an effective/creative manner in a challenging position with opportunity for professional challenges.",
};

export const skills = {
  technical: [
    { name: "Python", level: 75 },
    { name: "React JS", level: 80 },
    { name: "Java", level: 80 },
    { name: "SQL", level: 95 },
    { name: "JavaScript", level: 60 },
    { name: "MongoDB", level: 70 },
    { name: "Node.js", level: 75 },
    { name: "Express.js", level: 70 },
  ],
  soft: [
    "Multitasking",
    "Time Management", 
    "Teamwork",
    "Adaptability",
    "Problem-Solving",
    "Quick Learning"
  ]
};

export const projects = [
  {
    title: "Binarization of Ancient Old Newspaper Document",
    year: "2021",
    description: "Collaborated in a team project focused on enhancing the readability and preservation of historical newspaper texts using advanced image processing techniques.",
    technologies: ["Python", "OpenCV", "Image Processing"],
    features: [
      "Applied Otsu, Sauvola, and Niblack's thresholding techniques",
      "Developed custom color mapping method",
      "Enhanced visual readability for archival purposes"
    ],
    imageUrl: "/assets/newspaper.jpg",
    imageAlt: "Binarization  of Newspaper",
  },
  {
    title: "Restoration of Ancient Mural Images Using Deep Learning",
    year: "2024", 
    description: "Developed and implemented a Multi-Generative Adversarial Network (GAN)-based model for restoring ancient mural images.",
    technologies: ["Python", "TensorFlow", "Deep Learning", "GANs"],
    features: [
      "Addressed fading, cracks, and texture degradation",
      "Enhanced visual quality and detail preservation",
      "Contributed to cultural heritage preservation"
    ],
    imageUrl: "/assets/Mural.jpg",
    imageAlt: "Mural Restoration",
  },
  {
    title: "Chess Cloud App",
    year: "2021",
    description: "Designed and developed a cloud-based platform for users to play, analyze, and improve chess skills.",
    technologies: ["React", "Node.js", "MongoDB", "Cloud Technologies"],
    features: [
      "Real-time gameplay functionality",
      "Move analysis and strategy recommendations", 
      "Cloud data storage and game history tracking"
    ],
    imageUrl: "assets/chess-5902045.jpg",
    imageAlt: "Chess board interface",
  }
];

export const hobbies = [
  "Reading Books",
  "Watching Movies", 
  "Listening to Music",
  "Photography",
  "Travelling"
];
