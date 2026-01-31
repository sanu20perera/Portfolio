import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, Calendar, ExternalLink, Code2, Database, Cloud, Smartphone, Award, Briefcase, GraduationCap, ArrowRight, Star, ChevronDown } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [visibleProjects, setVisibleProjects] = useState(3);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "Happy Pet - Veterinary Clinic Management System",
      period: "Nov 2025 - Dec 2025",
      company: "Onimta Information Technology (Pvt) Ltd",
      description: "A comprehensive mobile application for veterinary clinic management using React Native and Expo. Streamlines pet healthcare operations by digitizing customer and pet records, appointment scheduling, and medical history tracking.",
      highlights: [
        "Smart pet and customer search with real-time autocomplete functionality",
        "Dual selection modes: search by customer to view their pets, or direct pet name search",
        "Rich pet profiles with image management, breed tracking, and medical history",
        "Interactive UI with horizontal scrollable pet cards and visual selection feedback",
        "Comprehensive pet information management including pedigree, behavior notes, and vital statistics",
        "Calendar integration for birthday tracking and appointment management"
      ],
      tech: ["React Native", "TypeScript", "Expo", "NativeWind", "REST APIs", "State Management"],
      category: "Mobile Development",
      github: "https://github.com/Prophet199607/Happy-Pet-Mobile-App.git",
      color: "from-purple-500 to-pink-500",
      date: "2025-11"
    },
    {
      title: "Food Delivery App",
      period: "Oct 2025",
      company: "Personal Project",
      description: "A modern food delivery mobile application built with React Native and Expo, featuring secure authentication and real-time database management using Appwrite.",
      highlights: [
        "Secure user authentication with Appwrite",
        "Real-time database for menu items and orders",
        "Interactive restaurant browsing and food selection",
        "Order tracking and management system",
        "User profile management and order history"
      ],
      tech: ["React Native", "Expo", "Appwrite", "Authentication", "Real-time Database"],
      category: "Mobile Development",
      github: "https://github.com/sanu20perera/fast_food_app.git",
      color: "from-orange-500 to-red-500",
      date: "2025-10"
    },
    {
      title: "GEMID: Gemstone Identification App",
      period: "Oct 2024 - Jun 2025",
      company: "Informatics Institute of Technology",
      description: "Mobile application for gemstone identification using machine learning, featuring detection of inclusions and damage with 3D model visualization and Firebase backend.",
      highlights: [
        "Machine learning integration for detecting inclusions and damage in gemstones",
        "3D model visualization for enhanced user experience",
        "Firebase backend for real-time data management and scalability",
        "OpenCV integration for advanced image processing",
        "TensorFlow model implementation for accurate gemstone analysis"
      ],
      tech: ["React Native", "TensorFlow", "OpenCV", "Firebase", "Machine Learning", "3D Visualization"],
      category: "Machine Learning",
      github: "https://github.com/sanu20perera/GemApp.git",
      color: "from-cyan-500 to-blue-500",
      date: "2024-10"
    },
    {
      title: "Project Sentitube",
      period: "Sep 2022 - Apr 2023",
      company: "Informatics Institute of Technology",
      description: "Award-winning social media sentiment analysis tool addressing sarcasm detection. Winner of Best SDGP Award 2023.",
      highlights: [
        "Won Best SDGP Award 2023 for innovative approach to sarcasm detection",
        "Reduced false positives in social media feedback systems",
        "Developed with Java backend and React.js frontend",
        "Advanced sentiment analysis algorithms for improved accuracy"
      ],
      tech: ["Java", "React", "HTML/CSS", "Sentiment Analysis"],
      category: "Machine Learning",
      award: true,
      github: "sanu20perera/sentitube",
      color: "from-yellow-500 to-orange-500",
      date: "2023-04"
    },
    {
      title: "TravelTales – A Global Journey Through Stories",
      period: "Feb 2025 - May 2025",
      company: "Informatics Institute of Technology",
      description: "Full-stack travel blog application with secure user authentication, social features, live country data integration, and real-time search with pagination. Dockerized for scalable deployment.",
      highlights: [
        "Secure user authentication and CRUD operations for posts",
        "Social features including likes, follows, and user interactions",
        "Live country data integration for travel information",
        "Real-time search functionality with pagination",
        "Dockerized for scalable deployment and consistent environments"
      ],
      tech: ["Node.js", "Express.js", "SQLite", "REST APIs", "Docker", "Authentication"],
      category: "Full-Stack Development",
      github: "https://github.com/sanu20perera/ServerSide_CW2.git",
      color: "from-green-500 to-emerald-500",
      date: "2025-02"
    },
    {
      title: "Secure API Middleware for Country Data",
      period: "Mar 2025 - Apr 2025",
      company: "Informatics Institute of Technology",
      description: "Secure middleware web application with JWT authentication and API key management for country data integration. Features RestCountries API integration with normalized SQLite storage.",
      highlights: [
        "JWT authentication and API key management system",
        "Integration with RestCountries API for filtered country data",
        "SQLite database with normalized storage architecture",
        "Docker containerization for consistent deployment",
        "Secure middleware layer for API management"
      ],
      tech: ["Flask", "SQLite", "REST APIs", "Docker", "JWT", "API Management"],
      category: "Backend Development",
      github: "https://github.com/sanu20perera/ServerSide_CW1.git",
      color: "from-indigo-500 to-purple-500",
      date: "2025-03"
    },
    {
      title: "Super Fashion - Quotation Management Mobile App",
      period: "Aug 2025 - Oct 2025",
      company: "Onimta Information Technology (Pvt) Ltd",
      description: "Mobile-based quotation management solution designed to streamline the product quotation process for retail environments with real-time sales workflow management.",
      highlights: [
        "Dynamic quotation creation with auto-generated document numbers",
        "Customer and product selection from centralized databases",
        "Real-time totals including item count, quantity, and overall value",
        "Persistent data handling with secure backend API integration",
        "Support for saving, applying, and recalling quotations"
      ],
      tech: ["React Native", "JavaScript", "REST APIs", "State Management", "Local Storage"],
      category: "Mobile Development",
      github: "https://github.com/Prophet199607/super-fashion-quotation-app.git",
      color: "from-pink-500 to-rose-500",
      date: "2025-08"
    },
    {
      title: "Vote App - Real-time Voting Platform",
      period: "Aug 2025",
      company: "Personal Project",
      description: "A React Native Expo application for creating and managing polls with real-time voting capabilities. Features secure authentication and live vote tracking.",
      highlights: [
        "Firebase Authentication for secure user management (Email & Password)",
        "Real-time poll creation and management with Firestore",
        "Live vote tracking with Firebase Realtime Database",
        "Interactive voting UI with radio buttons and real-time vote counts",
        "One vote per user enforcement with visual feedback",
        "Percentage bars and vote indicators for each option"
      ],
      tech: ["React Native", "Expo", "Firebase", "Firestore", "Firebase Authentication", "Real-time Database"],
      category: "Mobile Development",
      github: "https://github.com/sanu20perera/CodeSec_Assessment.git",
      color: "from-blue-500 to-indigo-500",
      date: "2025-08"
    },
    {
      title: "Cinemax Streaming App",
      period: "Jan 2024 - Jul 2024",
      company: "Cloud99X",
      description: "React Native frontend for a movie streaming service with secure Firebase authentication, responsive layouts optimized for iOS and Android, and dynamic content loading with pagination.",
      highlights: [
        "Firebase Authentication for secure user logins",
        "Responsive layouts optimized for iOS and Android platforms",
        "REST API integration for dynamic content loading",
        "Implemented pagination for efficient content browsing",
        "Cross-platform development with performance optimization"
      ],
      tech: ["React Native", "Firebase", "REST APIs", "Cross-platform Development", "Performance Optimization"],
      category: "Mobile Development",
      github: "cloud99x/cinemax",
      color: "from-red-500 to-orange-500",
      date: "2024-01"
    },
    {
      title: "Vegatise Mobile App",
      period: "Jun 2023 - Jul 2024",
      company: "Cloud99X",
      description: "End-to-end cross-platform mobile application for client management with real-time data synchronization. Led full-stack development and deployed on Google Cloud Platform.",
      highlights: [
        "Led full-stack development of cross-platform mobile app",
        "Firebase integration for real-time data sync and authentication",
        "Deployed on Google Cloud Platform for high availability",
        "Comprehensive client management features",
        "Secure user authentication and data handling"
      ],
      tech: ["React Native", "Firebase", "Google Cloud Platform", "API Integration", "Real-time Sync"],
      category: "Mobile Development",
      github: "cloud99x/vegatise",
      color: "from-blue-500 to-cyan-500",
      date: "2023-06"
    },
    {
      title: "Hospital Management System",
      period: "Jan 2023 - May 2023",
      company: "Informatics Institute of Technology",
      description: "Java Swing desktop application for comprehensive hospital management including patient appointments, medical records, doctor schedules, and administrative workflows.",
      highlights: [
        "Patient appointment scheduling and management",
        "Medical records and patient information system",
        "Doctor schedule management and availability tracking",
        "Admin workflows for hospital operations",
        "Object-oriented design with Java Swing UI"
      ],
      tech: ["Java", "Java Swing", "OOP", "Desktop Application"],
      category: "Desktop Development",
      github: "sanu20perera/hospital-management",
      color: "from-teal-500 to-cyan-500",
      date: "2023-01"
    },
    {
      title: "Fuel Management System",
      period: "2022",
      company: "Informatics Institute of Technology",
      description: "JavaFX desktop application to streamline operations for fuel centers with inventory management and customer data handling using core Java OOP concepts.",
      highlights: [
        "Fuel stock inventory management system",
        "Customer data management with intuitive UI",
        "Implemented core Java OOP concepts for scalable data handling",
        "JavaFX-based modern desktop interface",
        "Real-time inventory tracking and updates"
      ],
      tech: ["Java", "JavaFX", "OOP", "Data Management"],
      category: "Desktop Development",
      github: "sanu20perera/fuel-management",
      color: "from-amber-500 to-yellow-500",
      date: "2022-01"
    },
    {
      title: "Tour Guide Website",
      period: "2021",
      company: "Informatics Institute of Technology",
      description: "Responsive tourism platform with hotel booking and itinerary planning features. First-year group project built with HTML, CSS, Bootstrap, and jQuery for dynamic user interactions.",
      highlights: [
        "Responsive tourism platform design",
        "Hotel booking and reservation system",
        "Itinerary planning features for travelers",
        "Dynamic user interactions with jQuery",
        "Collaborative team development",
        "User-friendly interface for travelers"
      ],
      tech: ["HTML", "CSS", "Bootstrap", "jQuery", "Frontend Development"],
      category: "Web Development",
      github: "sanu20perera/tour-guide-website",
      color: "from-sky-500 to-blue-500",
      date: "2021-01"
    }
  ].sort((a, b) => {
    return b.date.localeCompare(a.date);
  });

  const skills = {
    "Mobile Development": {
      icon: <Smartphone className="w-6 h-6 text-purple-600" />,
      items: ["React Native", "Expo", "TypeScript", "JavaScript", "Cross-platform Development"],
      color: "from-purple-500 to-pink-500"
    },
    "Backend Development": {
      icon: <Database className="w-6 h-6 text-purple-600" />,
      items: ["Node.js", "Express.js", "Flask", "REST APIs", "SQLite", "JWT Authentication"],
      color: "from-blue-500 to-cyan-500"
    },
    "Cloud & DevOps": {
      icon: <Cloud className="w-6 h-6 text-purple-600" />,
      items: ["Firebase", "Google Cloud Platform", "Docker", "CI/CD"],
      color: "from-green-500 to-emerald-500"
    },
    "Frontend Development": {
      icon: <Code2 className="w-6 h-6 text-purple-600" />,
      items: ["React", "HTML/CSS", "Bootstrap", "Tailwind CSS", "NativeWind", "UI/UX Design"],
      color: "from-orange-500 to-red-500"
    },
    "Other Technologies": {
      icon: <Award className="w-6 h-6 text-purple-600" />,
      items: ["TensorFlow", "OpenCV", "Machine Learning", "Git", "Sentiment Analysis"],
      color: "from-indigo-500 to-purple-500"
    }
  };

  const experience = [
    {
      role: "Associate Software Engineer",
      company: "Onimta Information Technology (Pvt) Ltd",
      period: "Aug 2025 - Dec 2025",
      duration: "5 months",
      location: "Colombo, Western Province, Sri Lanka",
      type: "Full-time",
      description: "Mobile Application Development focusing on React Native applications",
      color: "from-purple-500 to-pink-500"
    },
    {
      role: "Software Engineer Intern",
      company: "Cloud99X",
      period: "Jul 2023 - Jun 2024",
      duration: "1 year",
      location: "Colombo, Western Province, Sri Lanka",
      type: "Internship",
      description: "Front-End Development, Back-End Web Development, and Mobile Development",
      color: "from-blue-500 to-cyan-500"
    }
  ];

  const education = [
    {
      degree: "Bachelor of Engineering - Computer Software Engineering",
      institution: "University of Westminster",
      period: "Jan 2022 - Sep 2025",
      details: "Via Informatics Institute of Technology (IIT Campus)"
    }
  ];

  const ScrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  const displayedProjects = filteredProjects.slice(0, visibleProjects);
  const hasMoreProjects = visibleProjects < filteredProjects.length;

  const handleLoadMore = () => {
    setVisibleProjects(prev => prev + 3);
  };

  const handleFilterChange = (category) => {
    setActiveFilter(category);
    setVisibleProjects(3);
  };

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Sanuri Perera.pdf';
    link.download = 'Sanuri Perera.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-purple-50 text-gray-900 overflow-x-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #e5e7eb 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-purple-600">
              Sanuri Perera
            </div>

            <div className="hidden md:flex space-x-1">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => ScrollToSection(item.toLowerCase())}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${activeSection === item.toLowerCase()
                    ? 'text-purple-600 bg-purple-50'
                    : 'text-gray-600 hover:text-purple-600 hover:bg-gray-50'
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-gray-800 transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`w-full h-0.5 bg-gray-800 transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`w-full h-0.5 bg-gray-800 transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 space-y-2 pb-4">
              {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => ScrollToSection(item.toLowerCase())}
                  className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all ${activeSection === item.toLowerCase()
                    ? 'text-purple-600 bg-purple-50'
                    : 'text-gray-600 hover:bg-gray-50'
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full relative z-10 pt-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-50 border border-purple-200 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-purple-600 font-medium">Available for Opportunities</span>
              </div>

              <h1 className="text-6xl md:text-7xl font-bold leading-tight text-gray-900">
                Full-Stack &
                <br />
                <span className="text-purple-600">Mobile Developer</span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Software Engineering graduate specializing in React Native, Node.js, and cloud technologies.
                Passionate about building innovative solutions that make a real impact.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:sanuriperera20@gmail.com"
                  className="group px-8 py-4 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-all duration-300 hover:scale-105 inline-flex items-center space-x-2 shadow-lg shadow-purple-200"
                >
                  <Mail className="w-5 h-5" />
                  <span>Get in Touch</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <button
                  onClick={() => ScrollToSection('projects')}
                  className="px-8 py-4 border-2 border-purple-200 text-purple-600 rounded-xl font-semibold hover:bg-purple-50 hover:border-purple-300 transition-all duration-300 inline-flex items-center space-x-2"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={handleDownloadCV}
                  className="px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 hover:scale-105 inline-flex items-center space-x-2 shadow-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Download CV</span>
                </button>
              </div>

              <div className="flex space-x-4 pt-4">
                <a href="https://github.com/sanu20perera" target="_blank" rel="noopener noreferrer"
                  className="p-3 bg-gray-100 hover:bg-purple-600 hover:text-white rounded-xl transition-all duration-300 hover:scale-110">
                  <Github className="w-6 h-6" />
                </a>
                <a href="https://linkedin.com/in/sanuri-perera" target="_blank" rel="noopener noreferrer"
                  className="p-3 bg-gray-100 hover:bg-purple-600 hover:text-white rounded-xl transition-all duration-300 hover:scale-110">
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-purple-200 rounded-3xl blur-2xl opacity-30 animate-pulse"></div>
                <div className="relative w-80 h-80 rounded-3xl bg-gradient-to-br from-purple-100 to-purple-50 border border-purple-200 overflow-hidden">
                  <img
                    src="/profile.jpeg"
                    alt="Sanuri Perera"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="absolute inset-0 hidden items-center justify-center">
                    <div className="text-gray-400 text-center z-10">
                      <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-5xl font-bold text-white shadow-2xl">
                        SP
                      </div>
                      <p className="text-sm">Your photo will appear here</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => ScrollToSection('about')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer text-purple-600 hover:text-purple-700 transition-colors"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </section>

      <section id="about" className="relative py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              About Me
            </h2>
            <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-all duration-300">
                <p className="text-lg text-gray-600 leading-relaxed mb-4">
                  As a Software Engineering graduate from the University of Westminster, I am driven by a strong
                  passion for technology, innovation, and solving real-world problems. My technical experience spans
                  both frontend and backend development, with hands-on expertise in React Native, Node.js, Google
                  Cloud Platform (GCP), and Firebase.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-4">
                  Throughout my academic journey, I have built multiple mobile and web applications, gaining practical
                  experience in full-stack development, cloud integration, and modern software engineering practices.
                  I have also completed a comprehensive final-year project, further strengthening my skills in machine
                  learning, system design, and cloud-based deployment.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  I am eager to apply my technical abilities in a professional environment and contribute to impactful
                  projects. I thrive in dynamic, collaborative teams and am always motivated to learn, grow, and take
                  on new challenges in Full Stack Development and Software Engineering roles.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-all duration-300">
                <h3 className="text-2xl font-bold mb-6 text-purple-600">Education</h3>
                {education.map((edu, idx) => (
                  <div key={idx} className="flex items-start space-x-4">
                    <div className="p-3 bg-purple-100 rounded-xl border border-purple-200">
                      <GraduationCap className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg mb-1 text-gray-900">{edu.degree}</h4>
                      <p className="text-purple-600 font-medium mb-1">{edu.institution}</p>
                      <div className="flex items-center text-sm text-gray-500 mb-2">
                        <Calendar className="w-4 h-4 mr-2" />
                        {edu.period}
                      </div>
                      {edu.details && (
                        <p className="text-sm text-gray-500">{edu.details}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300">
                <h3 className="font-semibold text-lg mb-4 text-purple-600">Quick Info</h3>
                <div className="space-y-4">
                  <div className="flex items-center text-gray-700">
                    <div className="p-2 bg-purple-100 rounded-lg mr-3">
                      <MapPin className="w-5 h-5 text-purple-600" />
                    </div>
                    <span>Colombo, Sri Lanka</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <div className="p-2 bg-purple-100 rounded-lg mr-3">
                      <Mail className="w-5 h-5 text-purple-600" />
                    </div>
                    <span className="text-sm">sanuriperera20@gmail.com</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <div className="p-2 bg-purple-100 rounded-lg mr-3">
                      <Briefcase className="w-5 h-5 text-purple-600" />
                    </div>
                    <span>Open to Opportunities</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 border border-yellow-200 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <Award className="w-6 h-6 text-yellow-600" />
                  </div>
                  <h3 className="font-semibold text-lg text-yellow-800">Achievement</h3>
                </div>
                <p className="text-gray-900 font-semibold mb-1">Best SDGP Award 2023</p>
                <p className="text-sm text-gray-600">Project Sentitube - Sentiment Analysis Tool</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Professional Experience
            </h2>
            <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="space-y-8 max-w-5xl mx-auto">
            {experience.map((exp, idx) => (
              <div key={idx} className="group relative">
                <div className="relative bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-2xl font-bold mb-2 text-purple-600">{exp.role}</h3>
                      <p className="text-xl font-semibold text-gray-900 mb-2">{exp.company}</p>
                      <p className="text-gray-600">{exp.description}</p>
                    </div>
                    <div className="text-left md:text-right flex-shrink-0">
                      <div className="inline-block px-4 py-2 bg-purple-600 text-white rounded-full text-sm font-semibold mb-2 shadow-lg">
                        {exp.type}
                      </div>
                      <p className="text-sm text-gray-700 font-medium">{exp.period}</p>
                      <p className="text-sm text-gray-500">{exp.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin className="w-4 h-4 mr-2 text-purple-600" />
                    {exp.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="relative py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              My Projects
            </h2>
            <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {['All', 'Mobile Development', 'Full-Stack Development', 'Backend Development', 'Machine Learning', 'Desktop Development', 'Web Development'].map((category) => (
              <button
                key={category}
                onClick={() => handleFilterChange(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === category
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-white border border-gray-200 text-gray-700 hover:border-purple-400 hover:text-purple-600'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedProjects.map((project, idx) => (
              <div key={idx} className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className={`h-64 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-center p-6">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Code2 className="w-10 h-10" />
                      </div>
                      <p className="text-sm font-medium opacity-90">{project.category}</p>
                    </div>
                  </div>
                  {project.award && (
                    <div className="absolute top-4 right-4 flex items-center space-x-1 bg-white/90 backdrop-blur-sm text-yellow-600 px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg">
                      <Star className="w-3 h-3 fill-yellow-500" />
                      <span>Award</span>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-purple-600 transition-colors">
                    {project.title}
                  </h3>

                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <Briefcase className="w-4 h-4 mr-2" />
                    <span className="truncate">{project.company}</span>
                  </div>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.slice(0, 3).map((tech, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>

                  <a
                    // href={`https://github.com/${project.github}`}
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-12 h-12 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-all duration-300 hover:scale-110 shadow-lg"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {hasMoreProjects && (
            <div className="text-center mt-12">
              <button
                onClick={handleLoadMore}
                className="inline-flex items-center space-x-2 px-8 py-3 border-2 border-purple-200 text-purple-600 rounded-xl font-semibold hover:bg-purple-50 hover:border-purple-300 transition-all duration-300"
              >
                <span>Load more</span>
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </section>

      <section id="skills" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Technical Skills
            </h2>
            <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, data], idx) => (
              <div key={idx} className="group relative bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-3 bg-purple-100 rounded-xl">
                    {data.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{category}</h3>
                </div>
                <div className="space-y-3">
                  {data.items.map((skill, i) => (
                    <div key={i} className="flex items-center group/item">
                      <div className="w-2 h-2 rounded-full mr-3 bg-purple-600 group-hover/item:scale-150 transition-transform"></div>
                      <span className="text-gray-600 group-hover/item:text-purple-600 transition-colors">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <section id="contact" className="relative py-32 px-6 bg-gradient-to-br from-purple-50 to-white">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Let's Work Together
            </h2>
            <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full mb-8"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, 
              I'll try my best to get back to you!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-16">
            <a 
              href="mailto:sanuriperera20@gmail.com"
              className="group px-10 py-5 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-all duration-300 hover:scale-105 inline-flex items-center space-x-3 text-lg shadow-lg shadow-purple-200"
            >
              <Mail className="w-6 h-6" />
              <span>Send me an email</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="https://linkedin.com/in/sanuri-perera"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 border-2 border-purple-200 text-purple-600 rounded-xl font-semibold hover:bg-purple-50 hover:border-purple-300 transition-all duration-300 hover:scale-105 inline-flex items-center space-x-3 text-lg"
            >
              <Linkedin className="w-6 h-6" />
              <span>Connect on LinkedIn</span>
            </a>
          </div>

          <div className="pt-12 border-t border-gray-200">
            <p className="text-gray-500">
              © 2026 Sanuri Perera. Built with React & Tailwind CSS. All rights reserved.
            </p>
          </div>
        </div>
      </section> */}

      <section
        id="contact"
        className="relative py-32 px-6 bg-gradient-to-br from-purple-50 via-white to-purple-50"
      >
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Header */}
          <div className="mb-20 text-left">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Let's Build Something Together
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
              Have a project in mind, a technical question, or just want to connect
              professionally? I’m always open to discussing new opportunities and
              exciting challenges.
            </p>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Left: Contact Form */}
            <form className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-5 py-4 rounded-xl bg-white border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-medium">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-5 py-4 rounded-xl bg-white border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-medium">Message</label>
                <textarea
                  rows="5"
                  placeholder="Tell me about your project or inquiry..."
                  className="w-full px-5 py-4 rounded-xl bg-white border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="group px-10 py-5 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-all duration-300 hover:scale-105 inline-flex items-center space-x-3 text-lg shadow-lg shadow-purple-200"
              >
                <span>Send Message</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            {/* Right: Contact Info */}
            <div className="space-y-10">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  Contact Information
                </h3>
                <div className="space-y-4 text-gray-600">
                  <p className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-purple-600" />
                    sanuriperera20@gmail.com
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-purple-600" />
                    (+94) 70 300 6437
                  </p>
                  <p className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-purple-600" />
                    Sri Lanka
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  Connect on Social
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://linkedin.com/in/sanuri-perera"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl border border-purple-200 hover:bg-purple-50 transition"
                  >
                    <Linkedin className="w-6 h-6 text-purple-600" />
                  </a>

                  <a
                    href="mailto:sanuriperera20@gmail.com"
                    className="p-4 rounded-xl border border-purple-200 hover:bg-purple-50 transition"
                  >
                    <Mail className="w-6 h-6 text-purple-600" />
                  </a>

                  <a
                    href="#"
                    className="p-4 rounded-xl border border-purple-200 hover:bg-purple-50 transition"
                  >
                    <Github className="w-6 h-6 text-purple-600" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="pt-16 mt-20 border-t border-gray-200 text-center">
            <p className="text-gray-500">
              © 2026 Sanuri Perera.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Portfolio;