#!/usr/bin/env node

/**
 * GitHub API Scraping Module
 * 
 * Dieses Modul enthält alle Funktionen für GitHub API Scraping:
 * - Repository-Daten abrufen
 * - User-Informationen abrufen
 * - Code-Zeilen pro Repository
 * - Language-Statistiken
 */

const fs = require('fs');
const path = require('path');

// Lade .env-Datei aus dem Root-Verzeichnis
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

// Lade Portfolio-Konfiguration
const config = require('../../portfolio.config.js');

// Lade Scripts-Konfiguration
const scriptsConfig = require('../utils/config.js');

// GitHub API Konfiguration
const GITHUB_USERNAME = config.github.username;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN; // ← Token aus .env oder setup.js

// GitHub API URLs
const API_BASE = 'https://api.github.com';
const USER_REPOS_URL = `${API_BASE}/users/${GITHUB_USERNAME}/repos`;
const USER_INFO_URL = `${API_BASE}/users/${GITHUB_USERNAME}`;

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
  // Prüfe ob Token vorhanden ist
  if (!GITHUB_TOKEN) {
    console.log(`⚠️  API: No GitHub token configured, skipping API request`);
    return null;
  }
  
  try {
    console.log(`📡 API Fetching: ${url}`);
    const response = await fetch(url, { 
      headers,
      timeout: scriptsConfig.scraping.timeouts.api
    });
    
    if (!response.ok) {
      throw new Error(`GitHub API Error: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log(`✅ API Successfully fetched ${Array.isArray(data) ? data.length : 1} items`);
    return data;
  } catch (error) {
    console.error(`❌ API Error fetching ${url}:`, error.message);
    return null;
  }
}

/**
 * Fetcht Code-Zeilen pro Repository
 */
async function fetchRepositoryLanguages(repoName) {
  // Prüfe ob Token vorhanden ist
  if (!GITHUB_TOKEN) {
    console.log(`⚠️  API: No GitHub token configured, skipping language fetch for ${repoName}`);
    return {};
  }
  
  try {
    const url = `${API_BASE}/repos/${GITHUB_USERNAME}/${repoName}/languages`;
    console.log(`📊 API Fetching languages for: ${repoName}`);
    
    const response = await fetch(url, { headers });
    
    if (!response.ok) {
      console.log(`⚠️  No language data for ${repoName}`);
      return {};
    }
    
    const data = await response.json();
    console.log(`✅ API Found ${Object.keys(data).length} languages in ${repoName}`);
    return data;
  } catch (error) {
    console.error(`❌ API Error fetching languages for ${repoName}:`, error.message);
    return {};
  }
}

/**
 * Fetcht GitHub Repositories via API
 */
async function fetchRepositories() {
  console.log('📡 API: Fetching repositories...');
  return await fetchGitHubData(USER_REPOS_URL);
}

/**
 * Fetcht GitHub User Info via API
 */
async function fetchUserInfo() {
  console.log('📡 API: Fetching user info...');
  return await fetchGitHubData(USER_INFO_URL);
}

/**
 * Fetcht alle Repository-Sprachen für Skills-Berechnung
 */
async function fetchAllRepositoryLanguages(repos) {
  console.log('📊 API: Fetching all repository languages...');
  const allLanguages = {};
  
  for (const repo of repos) {
    const languages = await fetchRepositoryLanguages(repo.name);
    
    // Aggregiere Code-Zeilen pro Sprache
    Object.entries(languages).forEach(([lang, lines]) => {
      if (!allLanguages[lang]) {
        allLanguages[lang] = 0;
      }
      allLanguages[lang] += lines;
    });
  }
  
  return allLanguages;
}

/**
 * Validiert GitHub API Konfiguration
 */
function validateApiConfig() {
  if (!GITHUB_USERNAME || GITHUB_USERNAME.trim() === '') {
    throw new Error('GitHub username is not configured in portfolio.config.js');
  }
  
  console.log(`👤 API: Using GitHub username: ${GITHUB_USERNAME}`);
  console.log(`🔑 API: GitHub token: ${GITHUB_TOKEN ? 'Configured' : 'Not configured (rate limits may apply)'}`);
  
  return {
    username: GITHUB_USERNAME,
    token: GITHUB_TOKEN,
    hasToken: !!GITHUB_TOKEN
  };
}

module.exports = {
  fetchGitHubData,
  fetchRepositoryLanguages,
  fetchRepositories,
  fetchUserInfo,
  fetchAllRepositoryLanguages,
  validateApiConfig,
  // Konfiguration exportieren
  GITHUB_USERNAME,
  GITHUB_TOKEN,
  API_BASE,
  USER_REPOS_URL,
  USER_INFO_URL
};