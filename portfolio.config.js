/**
 * Portfolio Konfiguration
 * 
 * Diese Datei definiert alle Einstellungen für dein Portfolio
 * Du kannst hier anpassen, welche Features aktiviert sind und wie sie konfiguriert werden
 */

module.exports = {
  // GitHub Konfiguration
  github: {
    username: process.env.GITHUB_USERNAME || 'fr4iser90',
    // Welche Repositories sollen gefetcht werden
    fetchOptions: {
      includeForks: false,           // Forks einbeziehen?
      includeTemplates: false,      // Template-Repos einbeziehen?
      minStars: 0,                  // Mindestanzahl Stars
      minSize: 0,                   // Mindestgröße in KB
      languages: [],                // Spezifische Sprachen (leer = alle)
      topics: [],                   // Spezifische Topics (leer = alle)
      excludeRepos: []              // Repos die ausgeschlossen werden sollen
    }
  },

  // Portfolio Features (alle optional)
  features: {
    // Projekte-Sektion
    projects: {
      enabled: true,
      showFeatured: true,           // Featured Projects anzeigen
      showAll: true,               // All Projects anzeigen
      featuredCriteria: {
        minStars: 5,               // Mindestanzahl Stars für Featured
        manualOverride: [],        // Manuell als Featured markierte Repos
        excludeFromFeatured: []    // Von Featured ausschließen
      },
      categories: {
        enabled: true,             // Kategorien anzeigen
        customCategories: {        // Custom Kategorien
          'homelab': 'Homelab & Infrastructure',
          'automation': 'Automation & Scripts',
          'web-development': 'Web Development',
          'cli': 'Command Line Tools',
          'raspberry-pi': 'Raspberry Pi Projects',
          'nixos': 'NixOS Configurations',
          'tool': 'Tools & Utilities',
          'security': 'Security & Privacy',
          'gaming': 'Gaming Projects',
          'iot': 'IoT & Hardware'
        }
      }
    },

    // Skills-Sektion
    skills: {
      enabled: true,
      showTimeline: true,          // Skills-Timeline anzeigen
      timelineOptions: {
        groupByYear: true,         // Nach Jahren gruppieren
        showProgress: true,       // Fortschritt anzeigen
        includeProjects: true     // Projekte in Timeline einbeziehen
      },
      categories: {
        languages: true,          // Programmiersprachen
        frameworks: true,         // Frameworks & Libraries
        tools: true,             // Tools & Technologies
        databases: true,         // Datenbanken
        cloud: true              // Cloud Services
      }
    },

    // About Me Sektion
    aboutMe: {
      enabled: true,
      markdownFile: './content/about.md',  // Pfad zur Markdown-Datei
      showStats: true,            // GitHub Stats anzeigen
      showSocialLinks: true,      // Social Links anzeigen
      customBio: '',             // Custom Bio (überschreibt GitHub Bio)
      profileImage: ''            // Custom Profilbild (überschreibt GitHub Avatar)
    },

    // Blog-Sektion (optional)
    blog: {
      enabled: process.env.ENABLE_BLOG === 'true',             // Blog aktivieren?
      markdownDir: './content/blog/',  // Verzeichnis für Blog-Posts
      postFormat: 'markdown',     // Format der Posts
      showExcerpts: true,         // Excerpts anzeigen
      postsPerPage: 5,           // Posts pro Seite
      categories: true,          // Kategorien unterstützen
      tags: true                 // Tags unterstützen
    },

    // Contact-Form (optional)
    contact: {
      enabled: process.env.ENABLE_CONTACT === 'true',            // Contact-Form aktivieren?
      service: 'netlify',        // 'netlify', 'formspree', 'emailjs', 'custom'
      endpoint: '',              // Custom Endpoint
      fields: {                  // Formular-Felder
        name: { required: true, label: 'Name' },
        email: { required: true, label: 'Email' },
        subject: { required: true, label: 'Subject' },
        message: { required: true, label: 'Message', type: 'textarea' },
        company: { required: false, label: 'Company' },
        phone: { required: false, label: 'Phone' }
      },
      successMessage: 'Thank you for your message! I\'ll get back to you soon.',
      errorMessage: 'Sorry, there was an error sending your message. Please try again.'
    },

    // Terminal Game (optional)
    // Achtung: Diese Sektion landet in frontend/public/data/config.json, das
    // committet wird — hier NIE Passwörter eintragen. Das Frontend lädt die
    // Terminal-Credentials aus terminal-user-info.json (lokal, gitignored).
    terminal: {
      enabled: process.env.ENABLE_TERMINAL === 'true',           // Terminal aktivieren?
      hostname: process.env.TERMINAL_HOSTNAME,                  // Terminal Hostname
      username: process.env.TERMINAL_USERNAME,                   // Terminal Username
      showWelcomeMessage: true,   // Welcome Message anzeigen
      enableFileSystem: true,    // Fake Filesystem aktivieren
      enableCommands: true       // Terminal Commands aktivieren
    },

    // Theme-Switcher
    theme: {
      enabled: true,             // Dark/Light Mode aktivieren?
      defaultTheme: 'dark',      // 'dark', 'light', 'auto'
      themes: {
        dark: {
          name: 'Dark',
          primary: '#6366f1',
          secondary: '#8b5cf6',
          background: '#0f0f23',
          surface: '#1a1a2e',
          text: '#ffffff'
        },
        light: {
          name: 'Light',
          primary: '#3b82f6',
          secondary: '#6366f1',
          background: '#ffffff',
          surface: '#f8fafc',
          text: '#1e293b'
        }
      },
      persistChoice: true        // Theme-Wahl speichern
    },

    // Responsive Design
    responsive: {
      enabled: true,             // Responsive Design aktivieren?
      breakpoints: {
        mobile: '768px',
        tablet: '1024px',
        desktop: '1280px'
      },
      mobileFirst: true,         // Mobile-First Approach
      touchOptimized: true       // Touch-Optimierung
    }
  },

  // Layout-Konfiguration
  layout: {
    header: {
      showNavigation: true,      // Navigation anzeigen
      showLogo: true,           // Logo anzeigen
      sticky: true              // Sticky Header
    },
    footer: {
      showSocialLinks: true,    // Social Links anzeigen
      showCopyright: true,      // Copyright anzeigen
      showTechStack: true       // Tech Stack anzeigen
    },
    sections: {
      order: [                   // Reihenfolge der Sektionen
        'hero',
        'about',
        'projects',
        'skills',
        'blog',
        'contact'
      ],
      spacing: 'large'          // 'small', 'medium', 'large'
    }
  },

  // SEO & Meta
  seo: {
    title: 'Patrick B. - Tech Enthusiast & Homelab Stuff',
    description: 'Vibecoder mit Leidenschaft für Technologie, Homelab und Automatisierung',
    keywords: ['portfolio', 'homelab', 'nixos', 'raspberry-pi', 'tech-enthusiast', 'hobby-projects', 'automation'],
    author: 'Patrick B.',
    ogImage: '/assets/og-image.png',
    twitterCard: 'summary_large_image',
    canonicalUrl: 'https://fr4iser.com'
  },

  // Analytics (optional)
  analytics: {
    enabled: false,              // Analytics aktivieren?
    googleAnalytics: '',         // GA4 Measurement ID
    plausible: '',              // Plausible Domain
    umami: ''                   // Umami Website ID
  },

  // Performance
  performance: {
    lazyLoading: true,          // Lazy Loading für Bilder
    imageOptimization: true,    // Bild-Optimierung
    minifyAssets: true,         // Assets minifizieren
    preloadCritical: true       // Kritische Ressourcen preloaden
  }
};
