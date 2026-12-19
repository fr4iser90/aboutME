#!/usr/bin/env node

/**
 * Ehrliche Skill-Einschätzung basierend auf GitHub-Repositories
 * Berücksichtigt Code-Qualität, Komplexität und AI-Usage-Factor
 */

const fs = require('fs');
const path = require('path');

// Lade .env-Datei aus dem Root-Verzeichnis
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

// Lade Scripts-Konfiguration
const scriptsConfig = require('../utils/config.js');

// GitHub API Konfiguration
const GITHUB_USERNAME = process.env.GITHUB_USERNAME;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const API_BASE = 'https://api.github.com';

// Headers für GitHub API
const headers = {
  'Accept': 'application/vnd.github.v3+json',
  'User-Agent': scriptsConfig.playwright.page.userAgent
};

if (GITHUB_TOKEN) {
  headers['Authorization'] = `token ${GITHUB_TOKEN}`;
}

/**
 * Fetcht GitHub-Daten mit Error-Handling
 */
async function fetchGitHubData(url) {
  try {
    console.log(`📡 Fetching: ${url}`);
    const response = await fetch(url, { 
      headers,
      timeout: scriptsConfig.scraping.timeouts.api
    });
    
    if (!response.ok) {
      throw new Error(`GitHub API Error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`❌ Error fetching ${url}:`, error.message);
    return null;
  }
}

/**
 * Berechnet Code-Qualität basierend auf Repository-Metriken
 */
function calculateCodeQuality(repo) {
  let quality = 0;
  
  // README vorhanden
  if (repo.has_readme) quality += 2;
  
  // Tests vorhanden (basierend auf Dateinamen)
  const testFiles = ['test', 'spec', '__tests__', '.test.', '.spec.'];
  const hasTests = testFiles.some(pattern => 
    repo.name.toLowerCase().includes(pattern) || 
    (repo.description && repo.description.toLowerCase().includes(pattern))
  );
  if (hasTests) quality += 2;
  
  // Dokumentation
  if (repo.description && repo.description.length > 50) quality += 1;
  
  // CI/CD Pipeline
  if (repo.has_issues) quality += 1;
  
  // Repository-Größe (nicht nur Hello World)
  if (repo.size > 1000) quality += 1;
  
  return Math.min(quality, 7); // Max 7 Punkte
}

/**
 * Berechnet Projekt-Komplexität
 */
function calculateComplexity(repo) {
  let complexity = 0;
  
  // Repository-Größe
  if (repo.size > 5000) complexity += 2;
  else if (repo.size > 1000) complexity += 1;
  
  // Topics (verschiedene Technologien)
  if (repo.topics && repo.topics.length > 3) complexity += 2;
  else if (repo.topics && repo.topics.length > 1) complexity += 1;
  
  // Stars (Community-Bewertung)
  if (repo.stargazers_count > 10) complexity += 1;
  
  // Forks (wird verwendet)
  if (repo.forks_count > 5) complexity += 1;
  
  return Math.min(complexity, 6); // Max 6 Punkte
}

/**
 * Berechnet Maintenance-Aktivität
 */
function calculateMaintenance(repo) {
  let maintenance = 0;
  
  // Letzte Aktivität
  const lastUpdate = new Date(repo.updated_at);
  const sixMonthsAgo = new Date(Date.now() - 6 * 30 * 24 * 60 * 60 * 1000);
  
  if (lastUpdate > sixMonthsAgo) {
    maintenance += 3; // Aktiv in letzten 6 Monaten
  } else if (lastUpdate > new Date(Date.now() - 12 * 30 * 24 * 60 * 60 * 1000)) {
    maintenance += 1; // Aktiv in letzten 12 Monaten
  }
  
  // Commits (geschätzt basierend auf Größe)
  if (repo.size > 10000) maintenance += 2;
  else if (repo.size > 1000) maintenance += 1;
  
  return Math.min(maintenance, 5); // Max 5 Punkte
}

/**
 * Berechnet ehrliche Skill-Levels
 */
function getHonestSkillLevel(repos, language) {
  const languageRepos = repos.filter(r => r.language === language);
  
  if (languageRepos.length === 0) return 'Beginner';
  
  // Nur aktive Repositories (letzte 12 Monate)
  const activeRepos = languageRepos.filter(r => {
    const lastUpdate = new Date(r.updated_at);
    const twelveMonthsAgo = new Date(Date.now() - 12 * 30 * 24 * 60 * 60 * 1000);
    return lastUpdate > twelveMonthsAgo;
  });
  
  if (activeRepos.length === 0) return 'Beginner';
  
  // Berechne Durchschnittswerte
  const avgQuality = activeRepos.reduce((sum, repo) => 
    sum + calculateCodeQuality(repo), 0) / activeRepos.length;
  
  const avgComplexity = activeRepos.reduce((sum, repo) => 
    sum + calculateComplexity(repo), 0) / activeRepos.length;
  
  const avgMaintenance = activeRepos.reduce((sum, repo) => 
    sum + calculateMaintenance(repo), 0) / activeRepos.length;
  
  // Gewichtung: 40% Qualität, 35% Komplexität, 25% Maintenance
  const totalScore = (avgQuality * 0.4) + (avgComplexity * 0.35) + (avgMaintenance * 0.25);
  
  // AI-Usage-Factor: Reduziert alle Skills um 30% (weil hauptsächlich AI genutzt wird)
  const aiAdjustedScore = totalScore * 0.7;
  
  console.log(`📊 ${language}: Quality=${avgQuality.toFixed(1)}, Complexity=${avgComplexity.toFixed(1)}, Maintenance=${avgMaintenance.toFixed(1)}, Total=${totalScore.toFixed(1)}, AI-Adjusted=${aiAdjustedScore.toFixed(1)}`);
  
  // Ehrliche Einschätzung
  if (aiAdjustedScore >= 5) return 'Advanced';
  if (aiAdjustedScore >= 3) return 'Intermediate';
  return 'Beginner';
}

/**
 * Hauptfunktion
 */
async function analyzeSkills() {
  console.log('🔍 Starting honest skill analysis...');
  
  if (!GITHUB_USERNAME) {
    console.error('❌ GITHUB_USERNAME not found in .env file');
    return;
  }
  
  // Fetche alle Repositories
  const repos = await fetchGitHubData(`${API_BASE}/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`);
  
  if (!repos) {
    console.error('❌ Failed to fetch repositories');
    return;
  }
  
  console.log(`📦 Found ${repos.length} repositories`);
  
  // Gruppiere nach Sprache
  const languageStats = {};
  
  repos.forEach(repo => {
    if (repo.language) {
      if (!languageStats[repo.language]) {
        languageStats[repo.language] = {
          repos: [],
          count: 0
        };
      }
      languageStats[repo.language].repos.push(repo);
      languageStats[repo.language].count++;
    }
  });
  
  // Analysiere jede Sprache
  const skillAnalysis = {};
  
  for (const [language, data] of Object.entries(languageStats)) {
    if (data.count >= 1) { // Nur Sprachen mit mindestens 1 Repo
      const level = getHonestSkillLevel(repos, language);
      skillAnalysis[language] = {
        count: data.count,
        level: level,
        repos: data.repos.map(r => ({
          name: r.name,
          size: r.size,
          stars: r.stargazers_count,
          updated: r.updated_at,
          topics: r.topics || []
        }))
      };
    }
  }
  
  // Output in Root-Verzeichnis
  const outputPath = path.join(__dirname, '../skill-analysis.json');
  fs.writeFileSync(outputPath, JSON.stringify(skillAnalysis, null, 2));
  
  console.log('✅ Analysis complete! Check skill-analysis.json');
  
  // Zeige Zusammenfassung
  console.log('\n📋 Skill Summary:');
  Object.entries(skillAnalysis).forEach(([lang, data]) => {
    console.log(`  ${lang}: ${data.level} (${data.count} repos)`);
  });
}

// Führe Analyse aus
analyzeSkills().catch(console.error);