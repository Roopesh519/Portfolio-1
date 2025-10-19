// Portfolio data - structured content for the UI
export const portfolioData = {
  personal: {
    name: "Roopesh Shettigar",
    fullName: "Roopesh Shettigar",
    role: "Software Development Engineer in Test",
    tagline: "Information Science & Engineering graduate specializing in Automation Testing Frameworks and Behaviour Driven Development",
    bio: "I am an Information Science & Engineering graduate from A J Institute of Engineering and Technology. Currently working as a Software Development Engineer in Test 1 at 7EDGE. I have worked on diverse technical skills including Automation Testing Frameworks and Behaviour Driven Development.",
    email: "rsroopesh565@gmail.com",
    phone: "+91 8495824810",
    location: "Mangalore, India",
    website: "roopesh-s.netlify.app",
    github: "https://github.com/Roopesh519",
    linkedin: "https://linkedin.com/in/roopesh-shettigar",
    resume: "/resume.pdf"
  },

  skills: {
    technical: [
      { name: "HTML5", level: 90, category: "Web Development" },
      { name: "CSS3 Animation", level: 70, category: "Web Development" },
      { name: "JavaScript", level: 63, category: "Programming" },
      { name: "PHP", level: 63, category: "Programming" },
      { name: "Java", level: 60, category: "Programming" },
      { name: "Python", level: 60, category: "Programming" },
      { name: "C++", level: 55, category: "Programming" },
      { name: "C", level: 70, category: "Programming" },
      { name: "Behaviour Driven Development (BDD)", level: 80, category: "Testing" },
      { name: "Automation Testing", level: 60, category: "Testing" },
      { name: "Mobile Application Development", level: 78, category: "Mobile Development" },
      { name: "Web Development", level: 67, category: "Development" },
      { name: "Machine Learning", level: 60, category: "AI/ML" },
      { name: "Django", level: 60, category: "Web Framework" },
      { name: ".NET Framework", level: 60, category: "Web Framework" },
      { name: "MySQL", level: 70, category: "Database" },
      { name: "Android Studio", level: 78, category: "Mobile Development" },
      { name: "Rasa Framework", level: 60, category: "AI/ML" }
    ],
    soft: [
      "Creativity",
      "Problem Solving",
      "Team Collaboration", 
      "Communication",
      "Attention to Detail",
      "Continuous Learning"
    ]
  },

  experience: [
    {
      id: 1,
      title: "Software Development Engineer in Test",
      company: "7EDGE Private LTD.",
      period: "2024 - Present",
      location: "Kuloor, Mangalore",
      description: "Currently working as a Software Development Engineer in Test at 7EDGE Private LTD, focusing on automation testing frameworks and quality assurance processes.",
      achievements: [
        "Working on diverse technical skills including Automation Testing Frameworks",
        "Implementing Behaviour Driven Development (BDD) practices",
        "Contributing to software quality assurance processes"
      ],
      technologies: ["Automation Testing", "BDD", "Testing Frameworks", "Quality Assurance"]
    },
    {
      id: 2,
      title: "Machine Learning Intern",
      company: "Accolade Tech Solutions",
      period: "Aug - Sept 2023",
      location: "Kankanady, Mangalore",
      description: "Worked as Machine Learning Intern at Accolade Tech Solutions for a month, where I had the privilege to explore the field of machine learning.",
      achievements: [
        "Explored machine learning concepts and applications",
        "Gained hands-on experience in ML projects",
        "Worked on real-world ML implementations"
      ],
      technologies: ["Machine Learning", "Python", "Data Science", "AI"]
    }
  ],

  projects: [
    {
      id: 1,
      title: "Postal Info Application",
      description: "Mobile application development using Android Studio for postal information management.",
      longDescription: "Developed a comprehensive postal information management application using Android Studio. The app provides users with easy access to postal codes, addresses, and delivery tracking information. Built with modern Android development practices and user-friendly interface design.",
      image: "/api/placeholder/600/400",
      images: [
        "/api/placeholder/600/400",
        "/api/placeholder/600/400"
      ],
      technologies: ["Android Studio", "Java", "XML", "SQLite"],
      features: [
        "Postal code lookup functionality",
        "Address management system",
        "Delivery tracking features",
        "User-friendly interface",
        "Offline data storage",
        "Search and filter capabilities"
      ],
      github: "https://github.com/Roopesh519/postal-info-app",
      live: null,
      category: "Mobile Development",
      status: "Completed",
      year: "2023"
    },
    {
      id: 2,
      title: "Car Showroom Management",
      description: "File structure project using C++ for managing car showroom operations and inventory.",
      longDescription: "Developed a comprehensive car showroom management system using C++ with file-based data storage. The system handles inventory management, customer records, sales tracking, and administrative functions. Implemented using object-oriented programming principles and efficient file handling.",
      image: "/api/placeholder/600/400",
      images: [
        "/api/placeholder/600/400",
        "/api/placeholder/600/400"
      ],
      technologies: ["C++", "File I/O", "Object-Oriented Programming"],
      features: [
        "Inventory management system",
        "Customer record management",
        "Sales tracking and reporting",
        "File-based data storage",
        "Administrative functions",
        "Search and filter capabilities"
      ],
      github: "https://github.com/Roopesh519/car-showroom-management",
      live: null,
      category: "Desktop Application",
      status: "Completed",
      year: "2022"
    },
    {
      id: 3,
      title: "Courier DBMS Project",
      description: "Database management project using MySQL for courier service operations.",
      longDescription: "Designed and implemented a comprehensive courier service database management system using MySQL. The system handles package tracking, customer management, delivery routes, and administrative operations. Features efficient database design with proper normalization and query optimization.",
      image: "/api/placeholder/600/400",
      images: [
        "/api/placeholder/600/400",
        "/api/placeholder/600/400"
      ],
      technologies: ["MySQL", "Database Design", "SQL", "PHP"],
      features: [
        "Package tracking system",
        "Customer management",
        "Delivery route optimization",
        "Administrative dashboard",
        "Real-time status updates",
        "Reporting and analytics"
      ],
      github: "https://github.com/Roopesh519/courier-dbms",
      live: null,
      category: "Database Management",
      status: "Completed",
      year: "2023"
    },
    {
      id: 4,
      title: "Pacman Game",
      description: "Game development using Python Turtle graphics library.",
      longDescription: "Developed a classic Pacman game using Python's Turtle graphics library. The game features traditional Pacman gameplay with ghosts, power pellets, and score tracking. Implemented game mechanics including collision detection, AI for ghost movement, and level progression.",
      image: "/api/placeholder/600/400",
      images: [
        "/api/placeholder/600/400",
        "/api/placeholder/600/400"
      ],
      technologies: ["Python", "Turtle Graphics", "Game Development"],
      features: [
        "Classic Pacman gameplay",
        "AI-powered ghost movement",
        "Collision detection system",
        "Score tracking and high scores",
        "Level progression",
        "Interactive game controls"
      ],
      github: "https://github.com/Roopesh519/pacman-game",
      live: null,
      category: "Game Development",
      status: "Completed",
      year: "2022"
    },
    {
      id: 5,
      title: "Firewise - Fire Detection",
      description: "Machine learning project for fire detection using Django and .NET framework.",
      longDescription: "Developed an intelligent fire detection system using machine learning algorithms. The system analyzes images and sensor data to detect fire incidents in real-time. Built with Django for the web interface and .NET framework for backend processing, featuring high accuracy fire detection capabilities.",
      image: "/api/placeholder/600/400",
      images: [
        "/api/placeholder/600/400",
        "/api/placeholder/600/400"
      ],
      technologies: ["Django", ".NET Framework", "Machine Learning", "Python", "Computer Vision"],
      features: [
        "Real-time fire detection",
        "Image analysis capabilities",
        "Sensor data integration",
        "Alert notification system",
        "Web-based dashboard",
        "High accuracy detection"
      ],
      github: "https://github.com/Roopesh519/firewise-detection",
      live: null,
      category: "Machine Learning",
      status: "Completed",
      year: "2023"
    },
    {
      id: 6,
      title: "Mindcare Conversational AI - Chatbot",
      description: "Conversational AI chatbot using Rasa Framework for mental health support.",
      longDescription: "Developed an intelligent conversational AI chatbot using the Rasa Framework to provide mental health support and guidance. The chatbot offers empathetic conversations, mental health resources, and crisis intervention capabilities. Features natural language processing and context-aware responses.",
      image: "/api/placeholder/600/400",
      images: [
        "/api/placeholder/600/400",
        "/api/placeholder/600/400"
      ],
      technologies: ["Rasa Framework", "Python", "NLP", "Machine Learning", "AI"],
      features: [
        "Natural language processing",
        "Context-aware conversations",
        "Mental health resource provision",
        "Crisis intervention capabilities",
        "Empathetic response generation",
        "Multi-language support"
      ],
      github: "https://github.com/Roopesh519/mindcare-chatbot",
      live: null,
      category: "AI/ML",
      status: "Completed",
      year: "2023"
    }
  ],

  testimonials: [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Product Manager",
      company: "Tech Solutions Inc.",
      content: "Roopesh's attention to detail and expertise in React Native testing has been invaluable to our team. His automation frameworks have significantly improved our development process.",
      avatar: "/api/placeholder/100/100"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Lead Developer",
      company: "Mobile Apps Co.",
      content: "Working with Roopesh has been a great experience. His deep understanding of mobile app testing and automation has helped us deliver high-quality products consistently.",
      avatar: "/api/placeholder/100/100"
    }
  ],

  education: [
    {
      degree: "Bachelor of Engineering",
      field: "Information Science and Engineering",
      institution: "AJ Institute of Engineering and Technology",
      year: "2020 - 2024",
      location: "Kuloor, Mangaluru",
      description: "Completed graduation in Information Science and Engineering with a CGPA of 7.6. During academic study, also worked on an internship at Accolade Tech Solutions, Mangalore.",
      achievements: [
        "CGPA: 7.6",
        "Completed internship at Accolade Tech Solutions",
        "Active participation in technical projects"
      ]
    },
    {
      degree: "Pre-University College",
      field: "Science (PCMC)",
      institution: "Parijnan PU College",
      year: "2018 - 2020",
      location: "Someshwara, Mangalore",
      description: "Completed PU in Science with the combination of PCMC. Scored distinction with 86.5% marks. Attended CET exams and achieved rank of 37000 amongst 2 lakh candidates.",
      achievements: [
        "Distinction with 86.5% marks",
        "CET rank: 37000 amongst 2 lakh candidates",
        "Strong foundation in Science subjects"
      ]
    },
    {
      degree: "High School",
      field: "SSLC",
      institution: "Bharathi English Medium School",
      year: "2015 - 2018",
      location: "Masthikatte, Ullala, Mangalore",
      description: "Completed schooling in Bharathi English Medium School. During SSLC, scored 90.4% marks and achieved 1st rank in class in the board exam.",
      achievements: [
        "90.4% marks in SSLC",
        "1st rank in class",
        "Excellent academic performance"
      ]
    }
  ],

  certifications: [
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      year: "2023",
      credential: "CLF-CO2 Certificate",
      description: "Awarded AWS Certified Cloud Practitioner certification for clearing CLF-CO2 exam conducted by AWS. Verified on Credly by Pearson.",
      verifyUrl: "https://credly.com/badges/aws-certified-cloud-practitioner"
    },
    {
      name: "Participation Certificate - Idea Presentation",
      issuer: "Idea Conclave",
      year: "2023",
      credential: "Participation Certificate",
      description: "Certificate for actively participating in Idea Presentation for Better Mangalore. Event partnered with Smart City Corporation and Y20."
    },
    {
      name: "Volunteer Certificate",
      issuer: "Idea Conclave",
      year: "2023",
      credential: "Volunteer Certificate",
      description: "Certificate for actively volunteering in the event. Event partnered with Smart City Corporation and Y20."
    },
    {
      name: "Certificate of Appreciation - Y20 Talks",
      issuer: "Y20 & AIET Campus",
      year: "2023",
      credential: "Certificate of Appreciation",
      description: "Certificate awarded for volunteering and actively participating in Y20 Talks Cyber Security: Opportunities and challenges event that collaborated with Y20 at AIET campus."
    }
  ]
}

export default portfolioData
