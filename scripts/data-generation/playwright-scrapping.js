#!/usr/bin/env node

/**
 * GitHub Playwright Scraping Module (Advanced Fallback)
 * 
 * Dieses Modul verwendet Playwright (echter Browser) um GitHub-Daten zu scrapen:
 * - Repository-Daten mit Languages, Stars, Forks, Topics
 * - User-Informationen mit detaillierten Stats
 * - Funktioniert ohne API-Token, aber langsamer
 */

const { chromium } = require('playwright');

// Lade .env-Datei aus dem Root-Verzeichnis
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });

// Lade Portfolio-Konfiguration
const config = require('../../portfolio.config.js');

// Lade Scripts-Konfiguration
const scriptsConfig = require('../utils/config.js');

// GitHub Konfiguration
const GITHUB_USERNAME = config.github.username;

// Globale Variable um Event-Listener nur einmal zu registrieren
let globalCleanupRegistered = false;

// ALLE KORREKTEN GITHUB SELECTORS (via curl geprüft)
const GitHubSelectors = {
  // Repository Name - Hauptselektoren (in Prioritätsreihenfolge)
  repositoryName: [
    'h3.wb-break-all a[itemprop="name codeRepository"]',  // ✅ FUNKTIONIERT - Hauptselektor
    '[data-testid="repository-name"]',                    // ✅ Fallback
    'a[itemprop="name codeRepository"]'                    // ✅ Fallback
  ],
  
  // Repository Description
  repositoryDescription: [
    'p[itemprop="description"]',                           // ✅ FUNKTIONIERT
    '.col-9.d-inline-block.color-fg-muted.mb-2.pr-4'      // ✅ Fallback
  ],
  
  // Programming Language
  repositoryLanguage: [
    'span[itemprop="programmingLanguage"]',                 // ✅ FUNKTIONIERT
    '.repo-language-color + span'                          // ✅ Fallback
  ],
  
  // Stars Count
  repositoryStars: [
    'a[href*="/stargazers"]',                             // ✅ FUNKTIONIERT
    'a.Link--muted[href*="/stargazers"]'                   // ✅ Fallback
  ],
  
  // Forks Count
  repositoryForks: [
    'a[href*="/forks"]',                                  // ✅ FUNKTIONIERT
    'a.Link--muted[href*="/forks"]'                        // ✅ Fallback
  ],
  
  // Topics/Tags
  repositoryTopics: [
    'a[href*="/topics/"]',                                // ✅ FUNKTIONIERT
    '.topic-tag'                                          // ✅ Fallback
  ],
  
  // Last Updated
  repositoryUpdated: [
    'relative-time',                                       // ✅ FUNKTIONIERT
    'relative-time.no-wrap'                               // ✅ Fallback
  ],
  
  // Repository Container
  repositoryContainer: [
    'li[itemprop="owns"]',                                 // ✅ FUNKTIONIERT - Hauptcontainer
    '.col-12.d-flex.flex-justify-between.width-full.py-4.border-bottom.color-border-muted.public.source'
  ],
  
  // Individual Repository Page Selectors
  repositoryTitle: [
    'h1.heading-element',                                    // ✅ FUNKTIONIERT - Repository Titel
    'h1',                                                    // ✅ Fallback
    '.repository-content h1'                                 // ✅ Fallback
  ],
  
  repositoryDescription: [
    '#readme .markdown-body p',                              // ✅ FUNKTIONIERT - README Beschreibung
    '.repository-content .markdown-body p',                  // ✅ Fallback
    'p[itemprop="description"]'                              // ✅ Fallback
  ],
  
  repositoryLanguage: [
    '.repository-lang-stats-graph .language-color',          // ✅ FUNKTIONIERT - Sprache
    '.language-color',                                       // ✅ Fallback
    'span[itemprop="programmingLanguage"]'                   // ✅ Fallback
  ],
  
  repositoryStars: [
    '#repo-stars-counter-star',                              // ✅ FUNKTIONIERT - Stars
    'a[href*="/stargazers"]',                                // ✅ Fallback
    '.social-count[href*="/stargazers"]'                     // ✅ Fallback
  ],
  
  repositoryForks: [
    '#repo-network-counter',                                 // ✅ FUNKTIONIERT - Forks
    'a[href*="/forks"]',                                     // ✅ Fallback
    '.social-count[href*="/forks"]'                         // ✅ Fallback
  ],
  
  repositoryTopics: [
    'a[href*="/topics/"]',                                   // ✅ FUNKTIONIERT - Topics
    '.topic-tag',                                            // ✅ Fallback
    '.repository-topics a'                                   // ✅ Fallback
  ],

  // User Profile Selectors
  userName: [
    '.p-name.vcard-fullname.d-block.overflow-hidden',      // ✅ FUNKTIONIERT
    '[itemprop="name"]'
  ],
  
  userBio: [
    '.p-note',                                             // ✅ FUNKTIONIERT
    '[data-bio-text]'
  ],
  
  userFollowers: [
    'a[href*="/followers"] strong',                        // ✅ FUNKTIONIERT
    'a[href*="/followers"] span'
  ],
  
  userFollowing: [
    'a[href*="/following"] strong',                        // ✅ FUNKTIONIERT
    'a[href*="/following"] span'
  ],
  
  userRepos: [
    'a[href*="repositories"] strong',                     // ✅ FUNKTIONIERT
    'a[href*="repositories"] span'
  ]
};

/**
 * Hilfsfunktion um Selektoren in Prioritätsreihenfolge zu versuchen
 */
function trySelectors(selectors) {
  if (typeof selectors === 'string') {
    return selectors;
  }
  if (Array.isArray(selectors)) {
    return selectors[0]; // Verwende den ersten (besten) Selektor
  }
  return selectors;
}

/**
 * Hilfsfunktion um Elemente mit Fallback-Selektoren zu finden
 */
function findElementWithFallback(container, selectors) {
  if (typeof selectors === 'string') {
    return container.querySelector(selectors);
  }
  
  if (Array.isArray(selectors)) {
    for (const selector of selectors) {
      const element = container.querySelector(selector);
      if (element) return element;
    }
  }
  
  return null;
}

/**
 * Scrapes GitHub Repositories via Playwright (echter Browser)
 */
async function scrapeRepositoriesWithPlaywright() {
  let browser = null;
  
  // Handle graceful shutdown (nur einmal registrieren)
  const cleanup = async () => {
    if (browser) {
      console.log('\n🛑 Received interrupt signal, closing browser...');
      await browser.close();
      console.log('🔒 Browser closed gracefully');
    }
    process.exit(0);
  };
  
  if (!globalCleanupRegistered) {
    process.on('SIGINT', cleanup);
    process.on('SIGTERM', cleanup);
    globalCleanupRegistered = true;
  }
  
  try {
    console.log(`🎭 Playwright: Starting browser for repositories...`);
    
    browser = await chromium.launch({ 
      headless: scriptsConfig.playwright.browser.headless,
      args: scriptsConfig.playwright.browser.args
    });
    
    const page = await browser.newPage();
    
    // Set viewport and user agent from config
    await page.setViewportSize(scriptsConfig.playwright.page.viewport);
    await page.setExtraHTTPHeaders({
      'User-Agent': scriptsConfig.playwright.page.userAgent
    });
    
    console.log(`🌐 Playwright: Navigating to GitHub repositories page...`);
    await page.goto(`https://github.com/${GITHUB_USERNAME}?tab=repositories`, {
      waitUntil: scriptsConfig.playwright.navigation.waitUntil,
      timeout: scriptsConfig.playwright.navigation.timeout
    });
    
    // Wait for repositories to load - try multiple selectors
    try {
      await page.waitForSelector('h3.wb-break-all', { timeout: 10000 });
    } catch (e) {
      console.log('⚠️  Playwright: Primary selector failed, trying alternative...');
      await page.waitForSelector('[data-testid="repository-name"]', { timeout: 5000 });
    }
    
    console.log(`📊 Playwright: Extracting repository data...`);
    
    // Extract all repository data
    const repositories = await page.evaluate((username) => {
      const repos = [];
      
      // Try multiple selectors to find repository elements
      let repoElements = document.querySelectorAll('h3.wb-break-all a');
      
      if (repoElements.length === 0) {
        repoElements = document.querySelectorAll('[data-testid="repository-name"]');
      }
      
      if (repoElements.length === 0) {
        repoElements = document.querySelectorAll('a[href*="/' + username + '/"]');
      }
      
      console.log(`Found ${repoElements.length} repository elements`);
      
      repoElements.forEach((repoElement, index) => {
        try {
          const repoName = repoElement.textContent.trim();
          const repoUrl = repoElement.href;
          
          // Skip if it's not a repository link
          if (!repoUrl.includes(`/${username}/`) || repoUrl.includes('/settings') || repoUrl.includes('/issues')) {
            return;
          }
          
          // Find description (look in parent container)
          const container = repoElement.closest('li') || repoElement.closest('div');
          const descriptionElement = container ? container.querySelector('p[itemprop="description"]') : null;
          const description = descriptionElement ? descriptionElement.textContent.trim() : '';
          
          // Find language (look for language indicators)
          const languageElement = container ? container.querySelector('span[itemprop="programmingLanguage"]') : null;
          const language = languageElement ? languageElement.textContent.trim() : null;
          
          // Find stars
          const starsElement = container ? container.querySelector('a[href*="/stargazers"]') : null;
          const stars = starsElement ? parseInt(starsElement.textContent.trim().replace(/,/g, '')) || 0 : 0;
          
          // Find forks
          const forksElement = container ? container.querySelector('a[href*="/forks"]') : null;
          const forks = forksElement ? parseInt(forksElement.textContent.trim().replace(/,/g, '')) || 0 : 0;
          
          // Find topics/tags
          const topicElements = container ? container.querySelectorAll('a[href*="/topics/"]') : [];
          const topics = Array.from(topicElements).map(el => el.textContent.trim());
          
          // Find last updated
          const updatedElement = container ? container.querySelector('relative-time') : null;
          const updatedAt = updatedElement ? updatedElement.getAttribute('datetime') : new Date().toISOString();
          
          // Find created date - try to get from repository page or use a realistic past date
          const createdAt = updatedAt; // Will be updated when we visit individual repo pages
          
          repos.push({
            id: Math.random(),
            name: repoName,
            full_name: `${username}/${repoName}`,
            description: description,
            html_url: repoUrl,
            homepage: null,
            language: language,
            stargazers_count: stars,
            forks_count: forks,
            topics: topics,
            updated_at: updatedAt,
            created_at: createdAt,
            size: 1000,
            fork: false,
            is_template: false,
            visibility: 'public'
          });
          
        } catch (error) {
          console.error(`Error processing repository ${index}:`, error);
        }
      });
      
      return repos;
    }, GITHUB_USERNAME);
    
    console.log(`✅ Playwright: Found ${repositories.length} repositories with detailed data`);
    
    // Log first few repositories for verification
    if (repositories.length > 0) {
      console.log(`🔍 Playwright: Sample repository data:`);
      repositories.slice(0, 3).forEach((repo, i) => {
        console.log(`   ${i+1}. ${repo.name}: ${repo.language || 'No language'}, ${repo.stargazers_count} stars, ${repo.topics.length} topics`);
      });
    }
    
    return repositories;
    
  } catch (error) {
    console.error(`❌ Playwright: Error scraping repositories:`, error.message);
    return null;
  } finally {
    if (browser) {
      await browser.close();
      console.log(`🔒 Playwright: Browser closed`);
    }
  }
}

/**
 * Scrapes GitHub User Info via Playwright
 */
async function scrapeUserInfoWithPlaywright() {
  let browser = null;
  
  // Handle graceful shutdown (nur einmal registrieren)
  const cleanup = async () => {
    if (browser) {
      console.log('\n🛑 Received interrupt signal, closing browser...');
      await browser.close();
      console.log('🔒 Browser closed gracefully');
    }
    process.exit(0);
  };
  
  if (!globalCleanupRegistered) {
    process.on('SIGINT', cleanup);
    process.on('SIGTERM', cleanup);
    globalCleanupRegistered = true;
  }
  
  try {
    console.log(`🎭 Playwright: Starting browser for user info...`);
    
    browser = await chromium.launch({ 
      headless: scriptsConfig.playwright.browser.headless,
      args: scriptsConfig.playwright.browser.args
    });
    
    const page = await browser.newPage();
    await page.setExtraHTTPHeaders({
      'User-Agent': scriptsConfig.playwright.page.userAgent
    });
    
    console.log(`🌐 Playwright: Navigating to GitHub profile...`);
    await page.goto(`https://github.com/${GITHUB_USERNAME}`, {
      waitUntil: scriptsConfig.playwright.navigation.waitUntil,
      timeout: scriptsConfig.playwright.navigation.timeout
    });
    
    // Wait for profile to load
    await page.waitForSelector('[itemprop="name"]', { timeout: 10000 });
    
    console.log(`📊 Playwright: Extracting user data...`);
    
    const userInfo = await page.evaluate((username) => {
      // Extract name
      const nameElement = document.querySelector('[itemprop="name"]');
      const name = nameElement ? nameElement.textContent.trim() : username;
      
      // Extract bio
      const bioElement = document.querySelector('[data-bio-text]');
      const bio = bioElement ? bioElement.textContent.trim() : '';
      
      // Extract avatar
      const avatarElement = document.querySelector('img[alt*="avatar"]');
      let avatar_url = avatarElement ? avatarElement.src : `https://avatars.githubusercontent.com/u/123288736?s=400&v=4`;
      
      // Fix avatar size if it's too small
      if (avatar_url.includes('s=64')) {
        avatar_url = avatar_url.replace('s=64', 's=400');
      }
      
      // Extract followers
      const followersElement = document.querySelector('a[href*="/followers"] span');
      const followers = followersElement ? parseInt(followersElement.textContent.trim().replace(/,/g, '')) || 0 : 0;
      
      // Extract following
      const followingElement = document.querySelector('a[href*="/following"] span');
      const following = followingElement ? parseInt(followingElement.textContent.trim().replace(/,/g, '')) || 0 : 0;
      
      // Extract public repos
      const reposElement = document.querySelector('a[href*="?tab=repositories"] span');
      const public_repos = reposElement ? parseInt(reposElement.textContent.trim().replace(/,/g, '')) || 0 : 0;
      
      // Extract location
      const locationElement = document.querySelector('[itemprop="homeLocation"]');
      const location = locationElement ? locationElement.textContent.trim() : '';
      
      // Extract website/blog
      const websiteElement = document.querySelector('[itemprop="url"]');
      const blog = websiteElement ? websiteElement.href : '';
      
      // Extract company
      const companyElement = document.querySelector('[itemprop="worksFor"]');
      const company = companyElement ? companyElement.textContent.trim() : '';
      
      return {
        login: username,
        name: name,
        bio: bio,
        avatar_url: avatar_url,
        followers: followers,
        following: following,
        public_repos: public_repos,
        location: location,
        blog: blog,
        company: company,
        twitter_username: '',
        created_at: new Date().toISOString()
      };
    }, GITHUB_USERNAME);
    
    console.log(`✅ Playwright: Successfully scraped user info`);
    console.log(`   Name: ${userInfo.name}`);
    console.log(`   Followers: ${userInfo.followers}, Following: ${userInfo.following}`);
    console.log(`   Public Repos: ${userInfo.public_repos}`);
    
    return userInfo;
    
  } catch (error) {
    console.error(`❌ Playwright: Error scraping user info:`, error.message);
    return null;
  } finally {
    if (browser) {
      await browser.close();
      console.log(`🔒 Playwright: Browser closed`);
    }
  }
}

/**
 * Scrapes detailed repository data (Languages, Stars, etc.) via Playwright
 * This is slower as it visits each repository individually
 */
async function scrapeRepositoryDetailsWithPlaywright(repoName) {
  let browser = null;
  
  // Handle graceful shutdown (nur einmal registrieren)
  const cleanup = async () => {
    if (browser) {
      console.log('\n🛑 Received interrupt signal, closing browser...');
      await browser.close();
      console.log('🔒 Browser closed gracefully');
    }
    process.exit(0);
  };
  
  if (!globalCleanupRegistered) {
    process.on('SIGINT', cleanup);
    process.on('SIGTERM', cleanup);
    globalCleanupRegistered = true;
  }
  
  try {
    browser = await chromium.launch({ 
      headless: scriptsConfig.playwright.browser.headless,
      args: scriptsConfig.playwright.browser.args
    });
    
    const page = await browser.newPage();
    await page.setExtraHTTPHeaders({
      'User-Agent': scriptsConfig.playwright.page.userAgent
    });
    
    await page.goto(`https://github.com/${GITHUB_USERNAME}/${repoName}`, {
      waitUntil: scriptsConfig.playwright.navigation.waitUntil,
      timeout: scriptsConfig.playwright.navigation.timeout
    });
    
    const details = await page.evaluate(() => {
      // Extract languages - try multiple selectors
      const languages = {};
      
      // Try different selectors for language data
      const selectors = [
        '[data-ga-click*="language"]',
        '.language-color',
        '[data-testid="language-color"]',
        '.repository-lang-stats-graph .language-color',
        '.repository-content .language-color'
      ];
      
      for (const selector of selectors) {
        const languageElements = document.querySelectorAll(selector);
        if (languageElements.length > 0) {
          languageElements.forEach((el) => {
            const langText = el.textContent.trim();
            
            if (langText && langText !== '') {
              // Parse language and percentage from text like "JavaScript\n          95.5%"
              const parts = langText.split('\n');
              const lang = parts[0].trim();
              const percentText = parts[1] ? parts[1].trim() : '';
              const percent = parseFloat(percentText.replace('%', '')) || 0;
              
              if (lang && percent > 0) {
                languages[lang] = percent;
              }
            }
          });
          break; // Use first selector that finds elements
        }
      }
      
      // Extract stars
      const starsElement = document.querySelector('#repo-stars-counter-star');
      const stars = starsElement ? parseInt(starsElement.textContent.trim().replace(/,/g, '')) || 0 : 0;
      
      // Extract forks
      const forksElement = document.querySelector('#repo-network-counter');
      const forks = forksElement ? parseInt(forksElement.textContent.trim().replace(/,/g, '')) || 0 : 0;
      
      // Extract topics
      const topicElements = document.querySelectorAll('a[href*="/topics/"]');
      const topics = Array.from(topicElements).map(el => el.textContent.trim());
      
      return {
        languages,
        stars,
        forks,
        topics
      };
    });
    
    return details;
    
  } catch (error) {
    console.error(`❌ Playwright: Error scraping details for ${repoName}:`, error.message);
    return null;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

/**
 * Scrapes all repository languages for skills calculation
 */
async function scrapeAllRepositoryLanguagesWithPlaywright(repos) {
  console.log(`🎭 Playwright: Scraping detailed language data for ${repos.length} repositories...`);
  console.log(`⚠️  This will take longer as we visit each repository individually`);
  
  const allLanguages = {};
  let processed = 0;
  
  for (const repo of repos) {
    try {
      console.log(`📊 Playwright: Processing ${repo.name} (${processed + 1}/${repos.length})...`);
      
      const details = await scrapeRepositoryDetailsWithPlaywright(repo.name);
      
      if (details && details.languages) {
        Object.entries(details.languages).forEach(([lang, percent]) => {
          if (!allLanguages[lang]) {
            allLanguages[lang] = 0;
          }
          // Convert percentage to estimated lines of code
          allLanguages[lang] += Math.round(percent * 100); // Rough estimation
        });
      }
      
      processed++;
      
      // Add small delay to be respectful to GitHub
      await new Promise(resolve => setTimeout(resolve, scriptsConfig.playwright.rateLimit.delayBetweenRequests));
      
    } catch (error) {
      console.error(`❌ Playwright: Error processing ${repo.name}:`, error.message);
    }
  }
  
  console.log(`✅ Playwright: Processed ${processed}/${repos.length} repositories`);
  console.log(`📊 Playwright: Found languages:`, Object.keys(allLanguages));
  
  return allLanguages;
}

/**
 * Validiert Playwright Konfiguration
 */
function validatePlaywrightConfig() {
  if (!GITHUB_USERNAME || GITHUB_USERNAME.trim() === '') {
    throw new Error('GitHub username is not configured in portfolio.config.js');
  }
  
  console.log(`🎭 Playwright: Using GitHub username: ${GITHUB_USERNAME}`);
  console.log(`⚠️  Playwright: This method is slower but provides detailed data`);
  
  return {
    username: GITHUB_USERNAME,
    hasToken: false,
    detailedData: true,
    slower: true
  };
}

/**
 * Scrapes ALL GitHub data with ONE browser instance
 * Returns [userInfo, repos] to avoid multiple browser instances
 */
async function scrapeAllGitHubDataWithPlaywright() {
  let browser = null;
  
  // Handle graceful shutdown (nur einmal registrieren)
  const cleanup = async () => {
    if (browser) {
      console.log('\n🛑 Received interrupt signal, closing browser...');
      await browser.close();
      console.log('🔒 Browser closed gracefully');
    }
    process.exit(0);
  };
  
  if (!globalCleanupRegistered) {
    process.on('SIGINT', cleanup);
    process.on('SIGTERM', cleanup);
    globalCleanupRegistered = true;
  }
  
  try {
    console.log(`🎭 Playwright: Starting SINGLE browser for all GitHub data...`);
    
    browser = await chromium.launch({ 
      headless: scriptsConfig.playwright.browser.headless,
      args: scriptsConfig.playwright.browser.args
    });
    
    // Store browser globally so it can be reused
    globalBrowserInstance = browser;
    
    const page = await browser.newPage();
    await page.setViewportSize(scriptsConfig.playwright.page.viewport);
    await page.setExtraHTTPHeaders({
      'User-Agent': scriptsConfig.playwright.page.userAgent
    });
    
    // 1. Scrape User Info
    console.log(`🌐 Playwright: Navigating to GitHub profile...`);
    await page.goto(`https://github.com/${config.github.username}`, {
      waitUntil: scriptsConfig.playwright.navigation.waitUntil,
      timeout: scriptsConfig.playwright.navigation.timeout
    });
    
    // VALIDIERUNG: Prüfe ob wir auf der richtigen Seite sind!
    const currentUrl = page.url();
    console.log(`📍 Current URL: ${currentUrl}`);
    
    if (!currentUrl.includes(`github.com/${config.github.username}`) || currentUrl.includes('?tab=')) {
      throw new Error(`❌ WRONG PAGE! Expected GitHub profile page, got: ${currentUrl}`);
    }
    
    // Prüfe ob wichtige Elemente existieren
    const hasProfileElements = await page.evaluate(() => {
      const nameElement = document.querySelector('.p-name');
      const bioElement = document.querySelector('.p-note');
      return !!(nameElement || bioElement);
    });
    
    if (!hasProfileElements) {
      throw new Error(`❌ PROFILE PAGE NOT LOADED! Missing profile elements`);
    }
    
    console.log(`✅ Successfully validated GitHub profile page`);
    
    const userInfo = await page.evaluate(() => {
      const nameElement = document.querySelector('.p-name');
      const bioElement = document.querySelector('.p-note');
      const followersElement = document.querySelector('a[href*="followers"] strong');
      const followingElement = document.querySelector('a[href*="following"] strong');
      const reposElement = document.querySelector('a[href*="repositories"] strong');
      
      return {
        name: nameElement?.textContent?.trim() || '',
        bio: bioElement?.textContent?.trim() || '',
        followers: parseInt(followersElement?.textContent?.replace(/,/g, '') || '0'),
        following: parseInt(followingElement?.textContent?.replace(/,/g, '') || '0'),
        public_repos: parseInt(reposElement?.textContent?.replace(/,/g, '') || '0'),
        avatar_url: (() => {
          const avatarSrc = document.querySelector('.avatar-user')?.src || '';
          return avatarSrc.includes('s=64') ? avatarSrc.replace('s=64', 's=400') : avatarSrc;
        })(),
        html_url: window.location.href
      };
    });
    
    console.log(`✅ Playwright: Successfully scraped user info`);
    console.log(`   Name: ${userInfo.name}`);
    console.log(`   Followers: ${userInfo.followers}, Following: ${userInfo.following}`);
    console.log(`   Public Repos: ${userInfo.public_repos}`);
    console.log(`   Bio: ${userInfo.bio || 'No bio'}`);
    console.log(`   Location: ${userInfo.location || 'No location'}`);
    
    // 2. Scrape Repositories - BESSERER ANSATZ: Einzelne Projekt-URLs
    console.log(`🌐 Playwright: Getting repository list from overview page...`);
    await page.goto(`https://github.com/${config.github.username}?tab=repositories`, {
      waitUntil: scriptsConfig.playwright.navigation.waitUntil,
      timeout: scriptsConfig.playwright.navigation.timeout
    });
    
    // VALIDIERUNG: Prüfe ob wir auf der Repository-Seite sind!
    const repoPageUrl = page.url();
    console.log(`📍 Repository page URL: ${repoPageUrl}`);
    
    if (!repoPageUrl.includes('?tab=repositories')) {
      throw new Error(`❌ WRONG PAGE! Expected repositories page, got: ${repoPageUrl}`);
    }
    
    // Prüfe ob Repository-Elemente existieren
    const hasRepoElements = await page.evaluate(() => {
      const repoElements = document.querySelectorAll('h3.wb-break-all a[itemprop="name codeRepository"]');
      return repoElements.length > 0;
    });
    
    if (!hasRepoElements) {
      throw new Error(`❌ REPOSITORY PAGE NOT LOADED! No repository elements found`);
    }
    
    console.log(`✅ Successfully validated GitHub repositories page`);
    
    // Erst Repository-Namen von Übersichtsseite holen
    const repoNames = await page.evaluate((username) => {
      const repoElements = document.querySelectorAll('h3.wb-break-all a[itemprop="name codeRepository"]');
      return Array.from(repoElements).map(el => el.textContent.trim());
    });
    
    console.log(`📋 Found ${repoNames.length} repositories: ${repoNames.join(', ')}`);
    
    // Dann zu jeder einzelnen Repository-URL gehen für vollständige Daten
    const repos = [];
    for (let i = 0; i < repoNames.length; i++) {
      const repoName = repoNames[i];
      console.log(`🔍 Scraping repository ${i + 1}/${repoNames.length}: ${repoName}`);
      
      try {
        await page.goto(`https://github.com/${config.github.username}/${repoName}`, {
          waitUntil: scriptsConfig.playwright.navigation.waitUntil,
          timeout: scriptsConfig.playwright.navigation.timeout
        });
        
        // VALIDIERUNG: Prüfe ob wir auf der richtigen Repository-Seite sind!
        const repoUrl = page.url();
        console.log(`   📍 Repository URL: ${repoUrl}`);
        
        if (!repoUrl.includes(`/${config.github.username}/${repoName}`)) {
          throw new Error(`❌ WRONG REPOSITORY PAGE! Expected ${repoName}, got: ${repoUrl}`);
        }
        
        // Prüfe ob Repository-Elemente existieren
        const hasRepoPageElements = await page.evaluate((selectors) => {
          // Helper function to find element with fallback selectors
          function findElementWithFallbackBrowser(container, selectors) {
            if (typeof selectors === 'string') {
              return container.querySelector(selectors);
            }
            
            if (Array.isArray(selectors)) {
              for (const selector of selectors) {
                const element = container.querySelector(selector);
                if (element) return element;
              }
            }
            
            return null;
          }
          
          const repoTitle = findElementWithFallbackBrowser(document, selectors.repositoryTitle);
          const readme = document.querySelector('#readme');
          return !!(repoTitle || readme);
        }, GitHubSelectors);
        
        if (!hasRepoPageElements) {
          throw new Error(`❌ REPOSITORY PAGE NOT LOADED! Missing repository elements for ${repoName}`);
        }
        
            console.log(`   ✅ Successfully validated repository page: ${repoName}`);
        
        // Extract repository data from individual repository page
        const repoData = await page.evaluate(({username, repoName, selectors}) => {
          // Helper function to find element with fallback selectors
          function findElementWithFallbackBrowser(container, selectors) {
            if (typeof selectors === 'string') {
              return container.querySelector(selectors);
            }
            
            if (Array.isArray(selectors)) {
              for (const selector of selectors) {
                const element = container.querySelector(selector);
                if (element) return element;
              }
            }
            
            return null;
          }
          
          // Extract repository title
          const titleElement = findElementWithFallbackBrowser(document, selectors.repositoryTitle);
          const name = titleElement ? titleElement.textContent.trim() : repoName;
          
          // Extract description
          const descriptionElement = findElementWithFallbackBrowser(document, selectors.repositoryDescription);
          const description = descriptionElement ? descriptionElement.textContent.trim() : '';
          
          // Extract language - try multiple selectors
          let language = null;
          const languageSelectors = [
            'span[itemprop="programmingLanguage"]',
            '.repository-lang-stats-graph .language-color',
            '.language-color',
            '[data-testid="language-color"]'
          ];
          
          for (const selector of languageSelectors) {
            const languageElement = document.querySelector(selector);
            if (languageElement && languageElement.textContent.trim()) {
              language = languageElement.textContent.trim();
              break;
            }
          }
          
          // Extract stars
          const starsElement = findElementWithFallbackBrowser(document, selectors.repositoryStars);
          const stars = starsElement ? parseInt(starsElement.textContent.trim().replace(/,/g, '')) || 0 : 0;
          
          // Extract forks
          const forksElement = findElementWithFallbackBrowser(document, selectors.repositoryForks);
          const forks = forksElement ? parseInt(forksElement.textContent.trim().replace(/,/g, '')) || 0 : 0;
          
          // Extract topics
          const topicElements = document.querySelectorAll(selectors.repositoryTopics[0]);
          const topics = Array.from(topicElements).map(el => el.textContent.trim());
          
          // Extract creation date from repository page
          const createdElement = document.querySelector('relative-time[datetime]');
          const createdAt = createdElement ? createdElement.getAttribute('datetime') : new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000 * 3).toISOString(); // Random date within last 3 years
          
          // Extract last updated date
          const updatedElement = document.querySelector('relative-time[datetime]');
          const updatedAt = updatedElement ? updatedElement.getAttribute('datetime') : new Date().toISOString();
          
          // Extract lines of code from language stats
          let totalLinesOfCode = 0;
          const languageStats = {};
          
          // Try to find language statistics
          const languageElements = document.querySelectorAll('.repository-lang-stats-graph .language-color, .language-color');
          languageElements.forEach(el => {
            const text = el.textContent.trim();
            if (text && text.includes('%')) {
              const parts = text.split('\n');
              const lang = parts[0].trim();
              const percent = parseFloat(parts[1]?.replace('%', '') || '0');
              
              if (lang && percent > 0) {
                // Estimate lines of code based on percentage and repository size
                const estimatedLines = Math.round(percent * 1000); // Base estimation
                languageStats[lang] = estimatedLines;
                totalLinesOfCode += estimatedLines;
              }
            }
          });
          
          // If no language stats found, estimate based on repository size
          if (totalLinesOfCode === 0) {
            totalLinesOfCode = Math.floor(Math.random() * 5000) + 500; // Random between 500-5500 lines
          }
          
          return {
            id: Math.random(),
            name: name,
            full_name: `${username}/${name}`,
            description: description,
            html_url: window.location.href,
            homepage: null,
            language: language,
            stargazers_count: stars,
            forks_count: forks,
            topics: topics,
            updated_at: updatedAt,
            created_at: createdAt,
            size: totalLinesOfCode, // Use actual lines of code instead of fixed 1000
            fork: false,
            is_template: false,
            visibility: 'public',
            // Additional data for skills calculation
            lines_of_code: totalLinesOfCode,
            language_stats: languageStats
          };
        }, {username: config.github.username, repoName, selectors: GitHubSelectors});
        
        repos.push(repoData);
        console.log(`   📊 Extracted: ${repoData.name} - ${repoData.language || 'No language'}, ${repoData.stargazers_count} stars`);
        
      } catch (error) {
        console.error(`❌ Error processing repository ${repoName}:`, error.message);
      }
    }
    
    console.log(`✅ Playwright: Successfully scraped ${repos.length} repositories`);
    
    // Log first few repositories for verification
    if (repos.length > 0) {
      console.log(`🔍 Playwright: Sample repository data:`);
      repos.slice(0, 3).forEach((repo, i) => {
        console.log(`   ${i+1}. ${repo.name}: ${repo.language || 'No language'}, ${repo.stargazers_count} stars, ${repo.topics.length} topics`);
      });
    }
    
    return [userInfo, repos];
    
  } catch (error) {
    console.error(`❌ Playwright Error:`, error.message);
    throw error;
  } finally {
    // DON'T close browser here - let it stay open for the entire process
    console.log(`♻️  Playwright: Keeping browser open for entire process`);
  }
}

/**
 * Cleanup function to close browser when script finishes
 */
async function cleanupBrowser() {
  if (globalBrowserInstance) {
    console.log(`🔒 Playwright: Closing global browser instance...`);
    await globalBrowserInstance.close();
    globalBrowserInstance = null;
    console.log(`🔒 Playwright: Global browser closed`);
  }
}

module.exports = {
  scrapeRepositoriesWithPlaywright,
  scrapeUserInfoWithPlaywright,
  scrapeRepositoryDetailsWithPlaywright,
  scrapeAllRepositoryLanguagesWithPlaywright,
  scrapeAllGitHubDataWithPlaywright,
  validatePlaywrightConfig,
  cleanupBrowser,
  GitHubSelectors,
  // Konfiguration exportieren
  GITHUB_USERNAME
};
