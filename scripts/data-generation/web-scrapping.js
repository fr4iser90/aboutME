#!/usr/bin/env node

/**
 * GitHub Web Scraping Module (Fallback)
 * 
 * Dieses Modul enthält alle Funktionen für GitHub Web Scraping als Fallback:
 * - Repository-Daten aus HTML parsen
 * - User-Informationen aus HTML parsen
 * - Funktioniert ohne API-Token
 */

const fs = require('fs');
const path = require('path');

// Lade .env-Datei aus dem Root-Verzeichnis
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

// Lade Portfolio-Konfiguration
const config = require('../../portfolio.config.js');

// Lade Scripts-Konfiguration
const scriptsConfig = require('../utils/config.js');

// GitHub Konfiguration
const GITHUB_USERNAME = config.github.username;

/**
 * Scrapes GitHub Repositories via Web
 */
async function scrapeRepositories() {
  try {
    console.log(`🌐 Web Scraping: Fetching repositories for ${GITHUB_USERNAME}...`);
    
    const response = await fetch(`https://github.com/${GITHUB_USERNAME}?tab=repositories`, {
      headers: {
        'User-Agent': scriptsConfig.playwright.page.userAgent
      },
      timeout: scriptsConfig.scraping.timeouts.web
    });
    
    if (!response.ok) {
      throw new Error(`Web scraping failed: ${response.status}`);
    }
    
    const html = await response.text();
    
    // Debug: Speichere HTML für Analyse
    console.log(`🔍 Debug: HTML length: ${html.length} characters`);
    
    // Parse repositories from HTML
    const repos = [];
    
    // Debug: Suche nach Repository-spezifischen Patterns
    const repoPatterns = [
      /<h3[^>]*><a[^>]*href="\/[^"]+\/([^"]+)"/g,
      /<a[^>]*href="\/[^"]+\/([^"]+)"[^>]*class="[^"]*repository[^"]*"/g,
      /<a[^>]*href="\/[^"]+\/([^"]+)"[^>]*data-hovercard-type="repository"/g,
      /<h3 class="wb-break-all">\s*<a[^>]+href="\/[^"]+\/([^"]+)"/g,
      /<a[^>]*href="\/[^"]+\/([^"]+)"[^>]*class="[^"]*Link--primary[^"]*"/g
    ];
    
    // Erweiterte Patterns für detaillierte Daten
    const starsPattern = /<span[^>]*title="(\d+)"[^>]*class="[^"]*Counter[^"]*"[^>]*>(\d+)<\/span>/g;
    const languagePattern = /<a[^>]*href="\/[^"]+\/([^"]+)\/search\?l=([^"]+)"/g;
    
    console.log(`🔍 Debug: Testing ${repoPatterns.length} patterns...`);
    
    // Try multiple patterns to find repository links
    const patterns = repoPatterns;
    
    for (let i = 0; i < patterns.length; i++) {
      const pattern = patterns[i];
      const matches = html.match(pattern);
      console.log(`🔍 Debug: Pattern ${i + 1} found ${matches ? matches.length : 0} matches`);
      
      if (matches) {
        console.log(`🔍 Debug: First few matches:`, matches.slice(0, 3));
        
        for (const match of matches) {
          const repoNameMatch = match.match(/href="\/[^"]+\/([^"]+)"/);
          if (repoNameMatch) {
            const repoName = repoNameMatch[1];
            
            // Skip if it's not a repository (contains special characters or is too long)
            if (repoName.includes('/') || repoName.includes('?') || repoName.length > 50) {
              console.log(`🔍 Debug: Skipping ${repoName} (invalid format)`);
              continue;
            }
            
            // Basic repo data (we can't get all details from web scraping)
            const repo = {
              id: Math.random(), // Generate random ID
              name: repoName,
              full_name: `${GITHUB_USERNAME}/${repoName}`,
              description: '', // Can't easily extract from web
              html_url: `https://github.com/${GITHUB_USERNAME}/${repoName}`,
              homepage: null,
              language: null, // Would need to scrape individual repo pages
              stargazers_count: 0, // Would need to scrape individual repo pages
              forks_count: 0,
              topics: [],
              updated_at: new Date().toISOString(),
              created_at: new Date().toISOString(),
              size: 1000, // Default size
              fork: false,
              is_template: false,
              visibility: 'public'
            };
            
            // Avoid duplicates
            if (!repos.find(r => r.name === repoName)) {
              repos.push(repo);
              console.log(`🔍 Debug: Added repository: ${repoName}`);
            }
          }
        }
        break; // Use first pattern that finds matches
      }
    }
    
    console.log(`✅ Web Scraping: Found ${repos.length} repositories`);
    return repos;
    
  } catch (error) {
    console.error(`❌ Web Scraping: Failed to scrape repositories:`, error.message);
    return null;
  }
}

/**
 * Scrapes GitHub Profile via Web
 */
async function scrapeUserInfo() {
  try {
    console.log(`🌐 Web Scraping: Fetching user info for ${GITHUB_USERNAME}...`);
    
    const response = await fetch(`https://github.com/${GITHUB_USERNAME}`, {
      headers: {
        'User-Agent': scriptsConfig.playwright.page.userAgent
      },
      timeout: scriptsConfig.scraping.timeouts.web
    });
    
    if (!response.ok) {
      throw new Error(`Web scraping failed: ${response.status}`);
    }
    
    const html = await response.text();
    
    // Parse HTML for user data
    const nameMatch = html.match(/<title>([^<]+)/);
    const bioMatch = html.match(/<meta name="description" content="([^"]+)"/);
    const avatarMatch = html.match(/<meta property="og:image" content="([^"]+)"/);
    const followersMatch = html.match(/<span class="text-bold color-fg-default">(\d+)<\/span>\s*<span class="color-fg-muted">followers/);
    const reposMatch = html.match(/<span class="Counter" title="(\d+)">/);
    
    const userInfo = {
      login: GITHUB_USERNAME,
      name: nameMatch ? nameMatch[1].replace(` (${GITHUB_USERNAME})`, '') : GITHUB_USERNAME,
      bio: bioMatch ? bioMatch[1] : '',
      avatar_url: avatarMatch ? avatarMatch[1] : `https://github.com/${GITHUB_USERNAME}.png`,
      followers: followersMatch ? parseInt(followersMatch[1]) : 0,
      public_repos: reposMatch ? parseInt(reposMatch[1]) : 0,
      location: '',
      blog: '',
      company: '',
      twitter_username: '',
      following: 0,
      created_at: new Date().toISOString()
    };
    
    console.log(`✅ Web Scraping: Successfully scraped user info`);
    return userInfo;
    
  } catch (error) {
    console.error(`❌ Web Scraping: Failed to scrape user info:`, error.message);
    return null;
  }
}

/**
 * Web Scraping kann keine detaillierten Language-Daten liefern
 * Daher geben wir leere Daten zurück
 */
async function scrapeRepositoryLanguages(repoName) {
  console.log(`⚠️  Web Scraping: Cannot get detailed language data for ${repoName} (API only)`);
  return {};
}

/**
 * Web Scraping kann keine detaillierten Language-Daten für alle Repos liefern
 */
async function scrapeAllRepositoryLanguages(repos) {
  console.log(`⚠️  Web Scraping: Cannot get detailed language data for all repositories (API only)`);
  return {};
}

/**
 * Validiert Web Scraping Konfiguration
 */
function validateWebScrapingConfig() {
  if (!GITHUB_USERNAME || GITHUB_USERNAME.trim() === '') {
    throw new Error('GitHub username is not configured in portfolio.config.js');
  }
  
  console.log(`🌐 Web Scraping: Using GitHub username: ${GITHUB_USERNAME}`);
  console.log(`⚠️  Web Scraping: Limited data available (no API token)`);
  
  return {
    username: GITHUB_USERNAME,
    hasToken: false,
    limitedData: true
  };
}

module.exports = {
  scrapeRepositories,
  scrapeUserInfo,
  scrapeRepositoryLanguages,
  scrapeAllRepositoryLanguages,
  validateWebScrapingConfig,
  // Konfiguration exportieren
  GITHUB_USERNAME
};
