#!/usr/bin/env node

/**
 * Enhanced GitHub Data Scraper für statisches Portfolio
 * 
 * Dieses Script:
 * 1. Versucht GitHub API Scraping (primär)
 * 2. Fällt zurück auf Web Scraping (Fallback)
 * 3. Generiert statische JSON-Dateien
 * 4. Unterstützt Blog-Posts, Skills-Timeline, Contact-Form
 * 5. Ermöglicht statisches Hosting ohne API-Calls
 * 6. Vollständig konfigurierbar über portfolio.config.js
 */

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

// Importiere Scraping-Module
const apiScraping = require('./api-scrapping.js');
const webScraping = require('./web-scrapping.js');
const playwrightScraping = require('./playwright-scrapping.js');

// Lade .env-Datei aus dem Root-Verzeichnis
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

// Lade Portfolio-Konfiguration
const config = require('../../portfolio.config.js');

// Lade Scripts-Konfiguration
const scriptsConfig = require('../utils/config.js');

// Konfiguration
const OUTPUT_DIR = path.join(__dirname, '../../frontend/public/data');
const CONTENT_DIR = path.join(__dirname, '../../content');

/**
 * Holt alle GitHub-Daten mit einer einzigen Browser-Session
 * Folgt der konfigurierten Fallback-Reihenfolge aus config.js
 */
async function fetchAllGitHubData() {
  const scrapingOrder = scriptsConfig.scraping.order;
  let userInfo = null;
  let repos = null;
  
  // Versuche jede Methode in der konfigurierten Reihenfolge
  for (const method of scrapingOrder) {
    console.log(`🔄 Trying ${method} scraping method...`);
    
    // Retry-Logik für jede Methode
    const maxAttempts = scriptsConfig.scraping.retries.maxAttempts;
    const retryDelay = scriptsConfig.scraping.retries.delay;
    
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        // Verwende konfigurierte Timeouts
        const timeout = scriptsConfig.scraping.timeouts[method];
        
        if (method === 'api') {
          if (!userInfo) userInfo = await Promise.race([
            apiScraping.fetchUserInfo(),
            new Promise((_, reject) => setTimeout(() => reject(new Error('API timeout')), timeout))
          ]);
          if (!repos) repos = await Promise.race([
            apiScraping.fetchRepositories(),
            new Promise((_, reject) => setTimeout(() => reject(new Error('API timeout')), timeout))
          ]);
        } else if (method === 'playwright') {
          const playwright = require('./playwright-scrapping.js');
          // Verwende EINEN Browser für beide Operationen
          const [fetchedUserInfo, fetchedRepos] = await Promise.race([
            playwright.scrapeAllGitHubDataWithPlaywright(),
            new Promise((_, reject) => setTimeout(() => reject(new Error('Playwright timeout')), timeout))
          ]);
          if (!userInfo) userInfo = fetchedUserInfo;
          if (!repos) repos = fetchedRepos;
        } else if (method === 'web') {
          const webScraping = require('./web-scrapping.js');
          if (!userInfo) userInfo = await Promise.race([
            webScraping.scrapeUserInfo(),
            new Promise((_, reject) => setTimeout(() => reject(new Error('Web scraping timeout')), timeout))
          ]);
          if (!repos) repos = await Promise.race([
            webScraping.scrapeRepositories(),
            new Promise((_, reject) => setTimeout(() => reject(new Error('Web scraping timeout')), timeout))
          ]);
        }
        
        // Wenn beide Daten erfolgreich geholt wurden, breche ab
        if (userInfo && repos) {
          console.log(`✅ Successfully fetched data using ${method} method`);
          break;
        }
        
      } catch (error) {
        console.log(`⚠️  ${method} method attempt ${attempt}/${maxAttempts} failed: ${error.message}`);
        
        if (attempt < maxAttempts) {
          console.log(`⏳ Retrying ${method} in ${retryDelay}ms...`);
          await new Promise(resolve => setTimeout(resolve, retryDelay));
        }
      }
    }
    
    // Wenn beide Daten erfolgreich geholt wurden, breche aus der äußeren Schleife ab
    if (userInfo && repos) {
      break;
    }
  }
  
  // Validiere dass mindestens eine Methode funktioniert hat
  if (!userInfo || !repos) {
    throw new Error(`Failed to fetch GitHub data from all configured methods: ${scrapingOrder.join(', ')}. Please check your GitHub username and internet connection.`);
  }
  
  return [userInfo, repos];
}

/**
 * Generiert User-Daten aus gecachten Daten (ohne Browser)
 */
async function generateUserDataFromCache(userInfo) {
  // Lade About Me Markdown falls vorhanden
  let aboutMeContent = null;
  if (config.features.aboutMe.enabled && config.features.aboutMe.markdownFile) {
    aboutMeContent = await loadAboutMeContent(config.features.aboutMe.markdownFile);
  }

  return {
    username: userInfo.login,
    name: userInfo.name || userInfo.login,
    bio: config.features.aboutMe.customBio || userInfo.bio || '',
    avatar: config.features.aboutMe.profileImage || userInfo.avatar_url,
    location: userInfo.location || '',
    website: userInfo.blog || '',
    company: userInfo.company || '',
    twitter: userInfo.twitter_username || '',
    followers: userInfo.followers,
    following: userInfo.following,
    publicRepos: userInfo.public_repos,
    createdAt: userInfo.created_at,
    lastUpdated: new Date().toISOString(),
    generatedBy: userInfo.login ? 'github-scraper' : 'web-scraper',
    // Erweiterte About Me Daten
    aboutMe: aboutMeContent,
    socialLinks: {
      github: `https://github.com/${userInfo.login}`,
      twitter: userInfo.twitter_username ? `https://twitter.com/${userInfo.twitter_username}` : null,
      website: userInfo.blog || null,
      linkedin: null, // Kann in config hinzugefügt werden
      email: null     // Kann in config hinzugefügt werden
    }
  };
}

/**
 * Generiert Projekte-Daten aus gecachten Repository-Daten (ohne Browser)
 */
async function generateProjectsDataFromCache(repos) {
  // Filtere relevante Repositories basierend auf Konfiguration
  const relevantRepos = repos.filter(repo => {
    const fetchOptions = config.github.fetchOptions;
    
    // Grundlegende Filter
    if (!repo.visibility === 'public') return false;
    if (!fetchOptions.includeForks && repo.fork) return false;
    if (!fetchOptions.includeTemplates && repo.is_template) return false;
    if (repo.stargazers_count < fetchOptions.minStars) return false;
    if (repo.size < fetchOptions.minSize) return false;
    
    // Sprache-Filter
    if (fetchOptions.languages.length > 0 && !fetchOptions.languages.includes(repo.language)) {
      return false;
    }
    
    // Topic-Filter
    if (fetchOptions.topics.length > 0) {
      const hasMatchingTopic = repo.topics?.some(topic => 
        fetchOptions.topics.includes(topic)
      );
      if (!hasMatchingTopic) return false;
    }
    
    // Ausschluss-Filter
    if (fetchOptions.excludeRepos.includes(repo.name)) return false;
    
    return true;
  });

  // Sortiere nach Stars und Update-Datum
  const sortedRepos = relevantRepos.sort((a, b) => {
    const starDiff = b.stargazers_count - a.stargazers_count;
    if (starDiff !== 0) return starDiff;
    return new Date(b.updated_at) - new Date(a.updated_at);
  });

  // Generiere Projekte-Daten
  const projects = sortedRepos.map(repo => {
    const featuredCriteria = config.features.projects.featuredCriteria;
    
    // Bestimme ob Projekt featured ist
    let isFeatured = false;
    
    // Manuelle Override
    if (featuredCriteria.manualOverride.includes(repo.name)) {
      isFeatured = true;
    }
    // Ausschluss von Featured
    else if (featuredCriteria.excludeFromFeatured.includes(repo.name)) {
      isFeatured = false;
    }
    // Automatische Kriterien
    else if (repo.stargazers_count >= featuredCriteria.minStars) {
      isFeatured = true;
    }
    
    return {
      id: repo.id,
      name: repo.name,
      description: repo.description || 'No description available',
      githubUrl: repo.html_url,
      homepage: repo.homepage,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      topics: repo.topics || [],
      updatedAt: repo.updated_at,
      createdAt: repo.created_at,
      size: repo.size,
      // Zusätzliche Metadaten für Portfolio
      featured: isFeatured,
      category: getCategoryFromTopics(repo.topics || [], config.features.projects.categories.customCategories),
      technologies: getTechnologiesFromLanguage(repo.language),
      demoUrl: repo.homepage || null,
      // Erweiterte Metadaten
      readme: null, // Wird später gefüllt wenn verfügbar
      screenshots: [], // Screenshots aus README oder custom
      longDescription: null, // Erweiterte Beschreibung aus Markdown
      tags: repo.topics || [],
      difficulty: getDifficultyLevel(repo.stargazers_count, repo.size),
      status: getProjectStatus(repo.updated_at),
      contributors: repo.contributors_count || 1
    };
  });

  return {
    projects,
    totalCount: projects.length,
    featuredCount: projects.filter(p => p.featured).length,
    lastUpdated: new Date().toISOString(),
    generatedBy: repos.length > 0 ? 'github-scraper' : 'web-scraper'
  };
}

/**
 * Generiert Skills-Daten aus gecachten Repository-Daten (ohne Browser)
 */
async function generateSkillsDataFromCache(repos) {
  // Versuche API für Language-Daten (falls verfügbar)
  let allLanguages = {};
  if (apiScraping.GITHUB_TOKEN) {
    allLanguages = await apiScraping.fetchAllRepositoryLanguages(repos);
  }

  // Zähle Sprachen und deren Verwendung
  const languageStats = {};
  const topicsStats = {};

  for (const repo of repos) {
    // Zähle Repository-Verwendung und Code-Zeilen
    if (repo.language) {
      if (!languageStats[repo.language]) {
        languageStats[repo.language] = 0;
      }
      // Verwende echte Code-Zeilen falls verfügbar
      languageStats[repo.language] += repo.lines_of_code || repo.size || 1000;
    }
    
    // Falls Playwright language_stats hat, verwende diese
    if (repo.language_stats) {
      Object.entries(repo.language_stats).forEach(([lang, lines]) => {
        if (!languageStats[lang]) {
          languageStats[lang] = 0;
        }
        languageStats[lang] += lines;
      });
    }
    
    if (repo.topics) {
      repo.topics.forEach(topic => {
        topicsStats[topic] = (topicsStats[topic] || 0) + 1;
      });
    }
  }

  // Berechne Gesamt-Code-Zeilen für Prozentberechnung
  let grandTotalLines = Object.values(allLanguages).reduce((sum, lines) => sum + lines, 0);
  
  // Falls API keine Daten hat, verwende Playwright-Daten
  if (grandTotalLines === 0) {
    grandTotalLines = repos.reduce((sum, repo) => sum + (repo.lines_of_code || repo.size || 0), 0);
  }

  // Generiere Skills-Kategorien mit Code-Zeilen-Daten
  const skills = {
    languages: Object.entries(languageStats)
      .map(([name, codeLines]) => {
        // Verwende Playwright-Daten falls API-Daten nicht verfügbar
        const finalCodeLines = allLanguages[name] || codeLines;
        const percentage = grandTotalLines > 0 ? (finalCodeLines / grandTotalLines * 100).toFixed(1) : 0;
        
        return {
          name,
          count: Math.ceil(finalCodeLines / 1000), // Estimate count based on lines
          codeLines: finalCodeLines,
          percentage: parseFloat(percentage),
          level: getSkillLevelFromCodeLines(finalCodeLines),
          category: 'Programming Languages',
          icon: getLanguageIcon(name)
        };
      })
      .sort((a, b) => b.codeLines - a.codeLines),

    frameworks: Object.entries(topicsStats)
      .filter(([topic]) => isFramework(topic))
      .map(([name, count]) => ({
        name,
        count,
        codeLines: 0, // Frameworks haben keine direkten Code-Zeilen
        percentage: 0,
        level: getSkillLevel(count),
        category: 'Frameworks & Libraries',
        icon: getFrameworkIcon(name)
      }))
      .sort((a, b) => b.count - a.count),

    tools: Object.entries(topicsStats)
      .filter(([topic]) => isTool(topic))
      .map(([name, count]) => ({
        name,
        count,
        codeLines: 0, // Tools haben keine direkten Code-Zeilen
        percentage: 0,
        level: getSkillLevel(count),
        category: 'Tools & Technologies',
        icon: getToolIcon(name)
      }))
      .sort((a, b) => b.count - a.count)
  };

  return {
    ...skills,
    totalLanguages: skills.languages.length,
    totalFrameworks: skills.frameworks.length,
    totalTools: skills.tools.length,
    lastUpdated: new Date().toISOString(),
    generatedBy: allLanguages && Object.keys(allLanguages).length > 0 ? 'github-scraper' : 'web-scraper',
    allLanguages: allLanguages // Exportiere Language-Daten für Timeline
  };
}

/**
 * Generiert Skills-Timeline-Daten aus gecachten Repository-Daten (ohne Browser)
 */
async function generateSkillsTimelineDataFromCache(repos, existingLanguages = {}) {
  if (!config.features.skills.showTimeline) {
    return { timeline: [], milestones: [] };
  }

  const timeline = [];
  const milestones = [];

  // Gruppiere Repos nach Jahr (verwende created_at für korrekte Timeline)
  const reposByYear = {};
  repos.forEach(repo => {
    const year = new Date(repo.created_at).getFullYear();
    if (!reposByYear[year]) {
      reposByYear[year] = [];
    }
    reposByYear[year].push(repo);
  });

  // Erstelle Timeline-Einträge mit Code-Zeilen-Daten
  for (const year of Object.keys(reposByYear).sort()) {
    const yearRepos = reposByYear[year];
    const languages = {};
    const frameworks = {};
    const yearCodeLines = {};
    
    // Verwende bereits gefetchte Language-Daten (keine neuen API-Calls!)
    for (const repo of yearRepos) {
      // Verwende bereits vorhandene Language-Daten aus existingLanguages
      // Keine neuen API-Calls um Duplikate zu vermeiden
      
      if (repo.language) {
        languages[repo.language] = (languages[repo.language] || 0) + 1;
        
        // Verwende bereits gefetchte Code-Zeilen falls verfügbar
        if (existingLanguages[repo.language]) {
          if (!yearCodeLines[repo.language]) {
            yearCodeLines[repo.language] = 0;
          }
          yearCodeLines[repo.language] += existingLanguages[repo.language];
        }
      }
      
      if (repo.topics) {
        repo.topics.forEach(topic => {
          if (isFramework(topic) || isTool(topic)) {
            frameworks[topic] = (frameworks[topic] || 0) + 1;
          }
        });
      }
    }

    timeline.push({
      year: parseInt(year),
      projects: yearRepos.length,
      languages: Object.keys(languages),
      frameworks: Object.keys(frameworks),
      totalStars: yearRepos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
      totalCodeLines: Object.values(yearCodeLines).reduce((sum, lines) => sum + lines, 0),
      codeLinesByLanguage: yearCodeLines,
      milestones: yearRepos.filter(repo => repo.stargazers_count > 0).map(repo => ({
        project: repo.name,
        stars: repo.stargazers_count,
        language: repo.language
      }))
    });
  }

  return {
    timeline,
    milestones,
    lastUpdated: new Date().toISOString(),
    generatedBy: apiScraping.GITHUB_TOKEN ? 'timeline-generator' : 'web-scraper'
  };
}




/**
 * Generiert Blog-Daten aus Markdown-Dateien
 */
async function generateBlogData() {
  console.log('\n📝 Generating blog data...');
  
  if (!config.features.blog.enabled) {
    return { posts: [], totalCount: 0, categories: [], tags: [] };
  }

  const blogDir = path.join(CONTENT_DIR, 'blog');
  if (!fs.existsSync(blogDir)) {
    console.log('⚠️  Blog directory not found, creating empty blog data');
    return { posts: [], totalCount: 0, categories: [], tags: [] };
  }

  const files = fs.readdirSync(blogDir).filter(file => file.endsWith('.md'));
  const posts = [];
  const categories = new Set();
  const tags = new Set();

  for (const file of files) {
    try {
      const filePath = path.join(blogDir, file);
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const { data: frontmatter, content } = matter(fileContent);
      
      const post = {
        id: frontmatter.id || path.parse(file).name,
        title: frontmatter.title || 'Untitled',
        excerpt: frontmatter.excerpt || content.substring(0, 200) + '...',
        content: content,
        publishedAt: frontmatter.date || frontmatter.publishedAt,
        updatedAt: frontmatter.updatedAt || new Date().toISOString(),
        author: frontmatter.author || config.seo.author,
        category: frontmatter.category || 'General',
        tags: frontmatter.tags || [],
        featured: frontmatter.featured || false,
        draft: frontmatter.draft || false,
        slug: frontmatter.slug || path.parse(file).name,
        readingTime: Math.ceil(content.split(' ').length / 200), // Geschätzte Lesezeit
        image: frontmatter.image || null
      };

      if (!post.draft) {
        posts.push(post);
        if (post.category) categories.add(post.category);
        post.tags.forEach(tag => tags.add(tag));
      }
    } catch (error) {
      console.error(`❌ Error processing blog post ${file}:`, error.message);
    }
  }

  // Sortiere Posts nach Datum
  posts.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

  return {
    posts,
    totalCount: posts.length,
    categories: Array.from(categories),
    tags: Array.from(tags),
    lastUpdated: new Date().toISOString(),
    generatedBy: 'markdown-processor'
  };
}


/**
 * Hilfsfunktionen
 */
function getCategoryFromTopics(topics, customCategories = {}) {
  const categoryMap = {
    'web-development': 'Web Development',
    'mobile': 'Mobile Development',
    'desktop': 'Desktop Applications',
    'cli': 'Command Line Tools',
    'api': 'API Development',
    'library': 'Libraries',
    'tool': 'Tools & Utilities',
    'automation': 'Automation',
    'security': 'Security',
    'gaming': 'Gaming',
    ...customCategories
  };
  
  for (const topic of topics) {
    if (categoryMap[topic]) {
      return categoryMap[topic];
    }
  }
  
  return 'Other';
}

function getDifficultyLevel(stars, size) {
  if (stars >= 10 || size >= 10000) return 'Advanced';
  if (stars >= 5 || size >= 5000) return 'Intermediate';
  return 'Beginner';
}

function getProjectStatus(updatedAt) {
  const daysSinceUpdate = (new Date() - new Date(updatedAt)) / (1000 * 60 * 60 * 24);
  
  if (daysSinceUpdate <= 30) return 'Active';
  if (daysSinceUpdate <= 90) return 'Maintained';
  if (daysSinceUpdate <= 365) return 'Stable';
  return 'Archived';
}

async function loadAboutMeContent(markdownFile) {
  try {
    const filePath = path.join(__dirname, '..', '..', markdownFile);
    console.log(`🔍 Loading About Me content from: ${filePath}`);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      const { data: frontmatter, content: markdownContent } = matter(content);
      
      console.log(`✅ Successfully loaded About Me content (${content.length} characters)`);
      return {
        content: markdownContent,
        frontmatter: frontmatter,
        lastModified: fs.statSync(filePath).mtime.toISOString()
      };
    } else {
      console.log(`❌ About Me file not found: ${filePath}`);
    }
  } catch (error) {
    console.error(`❌ Error loading About Me content:`, error.message);
  }
  return null;
}

function getTechnologiesFromLanguage(language) {
  const techMap = {
    'TypeScript': ['TypeScript', 'JavaScript'],
    'JavaScript': ['JavaScript', 'Node.js'],
    'Python': ['Python'],
    'Java': ['Java'],
    'C++': ['C++'],
    'Rust': ['Rust'],
    'Go': ['Go'],
    'PHP': ['PHP'],
    'Ruby': ['Ruby']
  };
  
  return techMap[language] || [language];
}

function getSkillLevel(count) {
  if (count >= 10) return 'Expert';
  if (count >= 5) return 'Advanced';
  if (count >= 2) return 'Intermediate';
  return 'Beginner';
}

function getSkillLevelFromCodeLines(codeLines) {
  if (codeLines >= 10000) return 'Expert';
  if (codeLines >= 5000) return 'Advanced';
  if (codeLines >= 1000) return 'Intermediate';
  return 'Beginner';
}

function getLanguageIcon(language) {
  const icons = {
    'TypeScript': '🔷',
    'JavaScript': '🟨',
    'Python': '🐍',
    'Java': '☕',
    'C++': '⚡',
    'Rust': '🦀',
    'Go': '🐹',
    'PHP': '🐘',
    'Ruby': '💎'
  };
  return icons[language] || '💻';
}

function getFrameworkIcon(framework) {
  const icons = {
    'react': '⚛️',
    'vue': '💚',
    'angular': '🅰️',
    'nextjs': '▲',
    'nuxt': '💚',
    'express': '🚀',
    'fastapi': '⚡',
    'django': '🎸',
    'flask': '🌶️'
  };
  return icons[framework.toLowerCase()] || '🔧';
}

function getToolIcon(tool) {
  const icons = {
    'docker': '🐳',
    'kubernetes': '☸️',
    'aws': '☁️',
    'azure': '🔵',
    'gcp': '🌩️',
    'git': '📦',
    'github': '🐙',
    'gitlab': '🦊',
    'jenkins': '🔧',
    'terraform': '🏗️'
  };
  return icons[tool.toLowerCase()] || '🛠️';
}

function isFramework(topic) {
  const frameworks = ['react', 'vue', 'angular', 'nextjs', 'nuxt', 'express', 'fastapi', 'django', 'flask', 'spring', 'laravel'];
  return frameworks.includes(topic.toLowerCase());
}

function isTool(topic) {
  const tools = ['docker', 'kubernetes', 'aws', 'azure', 'gcp', 'git', 'github', 'gitlab', 'jenkins', 'terraform', 'ansible', 'vagrant'];
  return tools.includes(topic.toLowerCase());
}

/**
 * Hauptfunktion
 */
async function main() {
  console.log('🚀 Starting GitHub Data Scraping for Static Portfolio...\n');
  
  // Validiere Konfiguration
  try {
    apiScraping.validateApiConfig();
    
    // Debug-Info falls aktiviert
    if (scriptsConfig.debug.enabled) {
      console.log('🔧 Debug Mode: Enabled');
      console.log(`📊 Scraping Order: ${scriptsConfig.scraping.order.join(' → ')}`);
      console.log(`⏱️  API Timeout: ${scriptsConfig.scraping.timeouts.api}ms`);
      console.log(`⏱️  Playwright Timeout: ${scriptsConfig.scraping.timeouts.playwright}ms`);
      console.log(`⏱️  Web Timeout: ${scriptsConfig.scraping.timeouts.web}ms`);
    }
  } catch (error) {
    console.error('❌ CRITICAL ERROR:', error.message);
    process.exit(1);
  }
  
  // Erstelle Output-Verzeichnis
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    console.log(`📁 Created output directory: ${OUTPUT_DIR}`);
  }

  try {
    // Generiere alle Daten - mit geteilter Browser-Instanz
    console.log('📡 Fetching all GitHub data...');
    
    // Erst alle GitHub-Daten mit einem Browser holen
    console.log('🎭 Starting single browser session for all GitHub data...');
    const [userInfo, repos] = await fetchAllGitHubData();
    
    // Dann alle anderen Daten generieren (ohne Browser)
    console.log('👤 Generating user data...');
    const userData = await generateUserDataFromCache(userInfo);
    
    console.log('🚀 Generating projects data...');
    const projectsData = await generateProjectsDataFromCache(repos);
    
    console.log('🎯 Generating skills data...');
    const skillsData = await generateSkillsDataFromCache(repos);
    
    console.log('📝 Generating blog data...');
    const blogData = await generateBlogData();
    
    console.log('📈 Generating timeline data...');
    // Verwende bereits gefetchte Language-Daten aus skillsData um Duplikate zu vermeiden
    const timelineData = await generateSkillsTimelineDataFromCache(repos, skillsData.allLanguages || {});

    // Validiere dass alle kritischen Daten vorhanden sind
    if (!projectsData || !skillsData || !userData) {
      throw new Error('Critical data generation failed. Projects, skills, or user data is missing.');
    }

    // Schreibe JSON-Dateien
    fs.writeFileSync(
      path.join(OUTPUT_DIR, 'projects.json'),
      JSON.stringify(projectsData, null, 2)
    );
    console.log('✅ Generated projects.json');

    fs.writeFileSync(
      path.join(OUTPUT_DIR, 'skills.json'),
      JSON.stringify(skillsData, null, 2)
    );
    console.log('✅ Generated skills.json');

    fs.writeFileSync(
      path.join(OUTPUT_DIR, 'user.json'),
      JSON.stringify(userData, null, 2)
    );
    console.log('✅ Generated user.json');

    // Schreibe Blog-Daten falls aktiviert
    if (config.features.blog.enabled) {
      fs.writeFileSync(
        path.join(OUTPUT_DIR, 'blog.json'),
        JSON.stringify(blogData, null, 2)
      );
      console.log('✅ Generated blog.json');
    }

    // Schreibe Timeline-Daten falls aktiviert
    if (config.features.skills.showTimeline) {
      fs.writeFileSync(
        path.join(OUTPUT_DIR, 'timeline.json'),
        JSON.stringify(timelineData, null, 2)
      );
      console.log('✅ Generated timeline.json');
    }

    // Defense in depth: Terminal-Passwörter dürfen nie in die committete
    // config.json (das Frontend nutzt terminal-user-info.json, gitignored)
    const safeFeatures = JSON.parse(JSON.stringify(config.features));
    if (safeFeatures.terminal) {
      safeFeatures.terminal.password = null;
      safeFeatures.terminal.rootPassword = null;
    }

    // Schreibe Portfolio-Konfiguration für Frontend
    fs.writeFileSync(
      path.join(OUTPUT_DIR, 'config.json'),
      JSON.stringify({
        features: safeFeatures,
        layout: config.layout,
        seo: config.seo,
        theme: config.theme,
        lastUpdated: new Date().toISOString()
      }, null, 2)
    );
    console.log('✅ Generated config.json');

    console.log('\n🎉 Static data generation completed successfully!');
    console.log(`📊 Generated ${projectsData.totalCount} projects, ${skillsData.totalLanguages + skillsData.totalFrameworks + skillsData.totalTools} skills`);
    if (config.features.blog.enabled) {
      console.log(`📝 Generated ${blogData.totalCount} blog posts`);
    }
    if (config.features.skills.showTimeline) {
      console.log(`📈 Generated ${timelineData.timeline.length} timeline entries`);
    }
    
    // Cleanup browser instance (nur wenn Playwright verwendet wurde)
    try {
      // Prüfe ob Playwright überhaupt verwendet wurde
      if (scriptsConfig.scraping.order.includes('playwright')) {
        const playwright = require('./playwright-scrapping.js');
        await playwright.cleanupBrowser();
      }
    } catch (error) {
      console.log('⚠️  Browser cleanup failed:', error.message);
    }
    
  } catch (error) {
    console.error('\n❌ CRITICAL ERROR: Failed to generate portfolio data');
    console.error('================================================');
    console.error(`Error: ${error.message}`);
    console.error('\n🔧 Troubleshooting:');
    console.error('1. Check your GitHub username in portfolio.config.js');
    console.error('2. Verify your GitHub token has proper permissions');
    console.error('3. Ensure you have internet connection');
    console.error('4. Check if GitHub API is accessible');
    console.error('\n💡 Only real GitHub data (API or web scraping) will be used - no hardcoded fallbacks.');
    
    // Cleanup browser instance on error (nur wenn Playwright verwendet wurde)
    try {
      if (scriptsConfig.scraping.order.includes('playwright')) {
        const playwright = require('./playwright-scrapping.js');
        await playwright.cleanupBrowser();
      }
    } catch (cleanupError) {
      console.log('⚠️  Browser cleanup failed:', cleanupError.message);
    }
    
    process.exit(1);
  }
}

// Führe Script aus
if (require.main === module) {
  main().catch((error) => {
    console.error('❌ Error:', error);
    process.exit(1);
  });
}

module.exports = { 
  fetchAllGitHubData,
  generateUserDataFromCache, 
  generateProjectsDataFromCache, 
  generateSkillsDataFromCache,
  generateBlogData,
  generateSkillsTimelineDataFromCache
};

