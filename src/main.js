/**
 * Main Application Controller
 * Orchestrates UI and AI integration
 */

import { generateAdCopy, simulateThinkingDelay } from './local-ai.js';
import { t, getLanguages, getLanguageName } from './i18n.js';
import { analyzeCreativeSpecs, validateCopy } from './creative-specs.js';
import { estimateBudget } from './meta-optimizer.js';

// App State
const appState = {
  currentLanguage: 'en',
  localAIEndpoint: 'http://localhost:8080/v1/chat/completions',
  localAIModel: 'mistral',
  isConnected: false,
  history: []
};

// Load state from localStorage
function loadState() {
  const saved = localStorage.getItem('metaads-state');
  if (saved) {
    Object.assign(appState, JSON.parse(saved));
  }
}

// Save state to localStorage
function saveState() {
  localStorage.setItem('metaads-state', JSON.stringify(appState));
}

// UI Elements
let uiElements = {};

// Initialize application
export function initApp() {
  loadState();
  buildUI();
  setupEventListeners();
  updateLanguageDisplay();
  checkLocalAIConnection();
  
  console.log('✅ MetaAds Platform initialized');
}

// Build HTML structure
function buildUI() {
  const app = document.getElementById('app');
  
  app.innerHTML = `
    <div class="container">
      <!-- Header -->
      <header class="header">
        <div class="header-content">
          <h1>${t('appTitle', appState.currentLanguage)}</h1>
          <p class="subtitle">${t('appSubtitle', appState.currentLanguage)}</p>
          <div class="hero-badges">
            <span class="hero-badge">LocalAI Only</span>
            <span class="hero-badge">10 Languages</span>
            <span class="hero-badge">Creative Ads</span>
          </div>
        </div>
        <div class="header-controls">
          <select id="languageSelect" class="language-select">
            ${getLanguages().map(lang => `
              <option value="${lang}" ${lang === appState.currentLanguage ? 'selected' : ''}>
                ${getLanguageName(lang)}
              </option>
            `).join('')}
          </select>
          <button id="settingsBtn" class="settings-btn" title="${t('settings', appState.currentLanguage)}">⚙️</button>
        </div>
      </header>

      <!-- Main Content -->
      <main class="main-content">
        <!-- Form Section -->
        <section class="form-section">
          <h2>${t('generateButton', appState.currentLanguage)}</h2>
          <p class="section-helper">Your ad copy will be generated in <strong>${getLanguageName(appState.currentLanguage)}</strong>.</p>
          
          <form id="adForm" class="ad-form">
            <div class="form-group">
              <label>${t('brand', appState.currentLanguage)}</label>
              <input type="text" id="brand" placeholder="e.g., Apple, Nike, Coca-Cola" required>
            </div>

            <div class="form-group">
              <label>${t('description', appState.currentLanguage)}</label>
              <textarea id="description" placeholder="Describe your brand or product..." rows="3" required></textarea>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>${t('goal', appState.currentLanguage)}</label>
                <select id="goal" required>
                  <option value="awareness">${t('awareness', appState.currentLanguage)}</option>
                  <option value="traffic">${t('traffic', appState.currentLanguage)}</option>
                  <option value="leads">${t('leads', appState.currentLanguage)}</option>
                  <option value="sales">${t('sales', appState.currentLanguage)}</option>
                  <option value="engagement">${t('engagement', appState.currentLanguage)}</option>
                  <option value="appinstall">${t('appinstall', appState.currentLanguage)}</option>
                </select>
              </div>

              <div class="form-group">
                <label>${t('platform', appState.currentLanguage)}</label>
                <select id="platform" required>
                  <option value="social">${t('social', appState.currentLanguage)}</option>
                  <option value="email">${t('email', appState.currentLanguage)}</option>
                  <option value="search">${t('search', appState.currentLanguage)}</option>
                  <option value="other">${t('other', appState.currentLanguage)}</option>
                </select>
              </div>
            </div>

            <div class="creative-tips">
              <span class="tip-pill">Hook fast</span>
              <span class="tip-pill">Clear CTA</span>
              <span class="tip-pill">Audience-first</span>
              <span class="tip-pill">Native tone</span>
            </div>

            <div class="form-group">
              <label>${t('audience', appState.currentLanguage)}</label>
              <input type="text" id="audience" placeholder="e.g., Tech-savvy millennials, Budget-conscious families">
            </div>

            <div class="form-group">
              <label>${t('notes', appState.currentLanguage)}</label>
              <textarea id="notes" placeholder="Any additional context..." rows="2"></textarea>
            </div>

            <button type="submit" id="generateBtn" class="button-primary">
              ${t('generate', appState.currentLanguage)}
            </button>
          </form>
        </section>

        <!-- Results Section -->
        <section class="results-section" id="resultsSection" style="display:none;">
          <h2>${t('result', appState.currentLanguage)}</h2>
          
          <div class="result-card">
            <div class="result-header">
              <h3>${t('copy', appState.currentLanguage)}</h3>
              <button id="copyBtn" class="button-secondary" title="${t('copyToClipboard', appState.currentLanguage)}">📋</button>
            </div>
            <div id="resultCopy" class="result-text"></div>
          </div>

          <div class="result-info">
            <p><strong>${t('message', appState.currentLanguage)}:</strong> <span id="resultMessage"></span></p>
            <p><strong>${t('source', appState.currentLanguage)}:</strong> <span id="resultSource"></span></p>
          </div>

          <div class="analysis-section">
            <h3>📊 ${t('analytics', appState.currentLanguage)}</h3>
            <div id="analysisResults" class="analysis-grid"></div>
          </div>
        </section>

        <!-- Loading Indicator -->
        <div id="loadingIndicator" class="loading-indicator" style="display:none;">
          <div class="spinner"></div>
          <p>${t('generating', appState.currentLanguage)}...</p>
        </div>
      </main>

      <!-- Settings Modal -->
      <div id="settingsModal" class="modal" style="display:none;">
        <div class="modal-content">
          <div class="modal-header">
            <h2>${t('settings', appState.currentLanguage)}</h2>
            <button class="modal-close">&times;</button>
          </div>
          
          <div class="modal-body">
            <div class="settings-group">
              <h3>LocalAI ${t('settings', appState.currentLanguage)}</h3>
              
              <div class="form-group">
                <label>${t('endpoint', appState.currentLanguage)}</label>
                <input type="text" id="endpointInput" value="${appState.localAIEndpoint}" placeholder="http://localhost:8080/v1/chat/completions">
              </div>

              <div class="form-group">
                <label>${t('model', appState.currentLanguage)}</label>
                <input type="text" id="modelInput" placeholder="mistral" value="${appState.localAIModel || 'mistral'}">
              </div>

              <div class="linux-install-card">
                <h4>Linux LocalAI Quick Install</h4>
                <ol>
                  <li>Download Linux binary from LocalAI GitHub Releases.</li>
                  <li>Make it executable: <code>chmod +x local-ai-*</code></li>
                  <li>Run it: <code>./local-ai-*</code></li>
                  <li>Use endpoint: <code>http://localhost:8080/v1/chat/completions</code></li>
                </ol>
                <p class="install-note">WebUI is available at <code>http://localhost:8080</code>.</p>
              </div>

              <div class="status-indicator ${appState.isConnected ? 'connected' : 'disconnected'}">
                <span class="status-dot"></span>
                <span id="connectionStatus">${appState.isConnected ? t('connected', appState.currentLanguage) : t('disconnected', appState.currentLanguage)}</span>
              </div>

              <button id="testBtn" class="button-secondary">${t('testing', appState.currentLanguage)}</button>
            </div>
          </div>

          <div class="modal-footer">
            <button id="saveSettingsBtn" class="button-primary">${t('connect', appState.currentLanguage)}</button>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <footer class="footer">
        <p>MetaAds AI Platform v2.0 | LocalAI Integration</p>
      </footer>
    </div>
  `;

  // Cache UI elements
  uiElements = {
    app: document.getElementById('app'),
    languageSelect: document.getElementById('languageSelect'),
    settingsBtn: document.getElementById('settingsBtn'),
    adForm: document.getElementById('adForm'),
    generateBtn: document.getElementById('generateBtn'),
    loadingIndicator: document.getElementById('loadingIndicator'),
    resultsSection: document.getElementById('resultsSection'),
    resultCopy: document.getElementById('resultCopy'),
    resultMessage: document.getElementById('resultMessage'),
    resultSource: document.getElementById('resultSource'),
    copyBtn: document.getElementById('copyBtn'),
    analysisResults: document.getElementById('analysisResults'),
    settingsModal: document.getElementById('settingsModal'),
    endpointInput: document.getElementById('endpointInput'),
    modelInput: document.getElementById('modelInput'),
    connectionStatus: document.getElementById('connectionStatus'),
    testBtn: document.getElementById('testBtn'),
    saveSettingsBtn: document.getElementById('saveSettingsBtn'),
    modalClose: document.querySelector('.modal-close')
  };
}

// Setup event listeners
function setupEventListeners() {
  // Language selection
  uiElements.languageSelect.addEventListener('change', (e) => {
    appState.currentLanguage = e.target.value;
    saveState();
    buildUI();
    setupEventListeners();
  });

  // Form submission
  uiElements.adForm.addEventListener('submit', handleGenerateSubmit);

  // Settings
  uiElements.settingsBtn.addEventListener('click', () => {
    uiElements.settingsModal.style.display = 'flex';
  });

  uiElements.modalClose.addEventListener('click', () => {
    uiElements.settingsModal.style.display = 'none';
  });

  uiElements.saveSettingsBtn.addEventListener('click', saveSettings);
  uiElements.testBtn.addEventListener('click', testConnection);

  // Copy to clipboard
  uiElements.copyBtn.addEventListener('click', copyToClipboard);

  // Close modal on outside click
  window.addEventListener('click', (e) => {
    if (e.target === uiElements.settingsModal) {
      uiElements.settingsModal.style.display = 'none';
    }
  });
}

// Get form inputs
function getFormInputs() {
  return {
    brand: document.getElementById('brand').value,
    description: document.getElementById('description').value,
    goal: document.getElementById('goal').value,
    platform: document.getElementById('platform').value,
    audience: document.getElementById('audience').value,
    notes: document.getElementById('notes').value
  };
}

// Handle generate submit
async function handleGenerateSubmit(e) {
  e.preventDefault();

  const inputs = getFormInputs();
  
  // Show loading
  uiElements.loadingIndicator.style.display = 'flex';
  uiElements.resultsSection.style.display = 'none';

  try {
    // Simulate thinking
    await simulateThinkingDelay(1000);

    // Generate ad copy
    const result = await generateAdCopy(inputs, appState.currentLanguage, {
      endpoint: appState.localAIEndpoint,
      model: appState.localAIModel
    });

    // Analyze and optimize
    const specs = analyzeCreativeSpecs(result.copy, inputs.platform);
    const validation = validateCopy(result.copy);
    const budget = estimateBudget(inputs.goal, 'US', 7);

    // Display results
    displayResults(result, specs, validation, budget);

    // Save to history
    appState.history.push({
      timestamp: new Date().toISOString(),
      ...inputs,
      result: result.copy,
      language: appState.currentLanguage
    });
    saveState();

  } catch (error) {
    console.error('Error:', error);
    showError(t('error', appState.currentLanguage));
  } finally {
    uiElements.loadingIndicator.style.display = 'none';
  }
}

// Display results
function displayResults(result, specs, validation, budget) {
  uiElements.resultCopy.textContent = result.copy;
  uiElements.resultMessage.textContent = result.message;
  uiElements.resultSource.textContent = result.source === 'localai' ? 'LocalAI' : 'Fallback Template';

  // Show analysis
  const analysisHTML = `
    <div class="analysis-item">
      <h4>📏 ${t('copy', appState.currentLanguage)}</h4>
      <p>Length: ${specs.length}/${specs.maxLength} characters</p>
      <p>Score: ${specs.lengthScore.toFixed(0)}%</p>
    </div>
    
    <div class="analysis-item">
      <h4>✅ Validation</h4>
      <p>Score: ${validation.score}%</p>
      <p>${validation.isValid ? '✅ Valid' : '⚠️ Issues: ' + validation.issues.join(', ')}</p>
    </div>
    
    <div class="analysis-item">
      <h4>📊 Engagement</h4>
      <p>Has CTA: ${specs.hasCallToAction ? '✅' : '❌'}</p>
      <p>Has Urgency: ${specs.hasUrgency ? '✅' : '❌'}</p>
      <p>Readability: ${specs.readabilityScore}%</p>
    </div>
    
    <div class="analysis-item">
      <h4>💰 Budget Estimate</h4>
      <p>Daily: $${budget.dailyBudget}</p>
      <p>7-day: $${budget.totalBudget}</p>
      <p>Est. Clicks: ${budget.estimatedClicks}</p>
    </div>
  `;

  uiElements.analysisResults.innerHTML = analysisHTML;
  uiElements.resultsSection.style.display = 'block';
}

// Copy to clipboard
async function copyToClipboard() {
  const text = uiElements.resultCopy.textContent;
  try {
    await navigator.clipboard.writeText(text);
    const btn = uiElements.copyBtn;
    const originalText = btn.textContent;
    btn.textContent = t('copied', appState.currentLanguage);
    setTimeout(() => {
      btn.textContent = originalText;
    }, 2000);
  } catch (err) {
    console.error('Failed to copy:', err);
  }
}

// Save settings
function saveSettings() {
  appState.localAIEndpoint = uiElements.endpointInput.value;
  appState.localAIModel = uiElements.modelInput.value || 'mistral';
  saveState();
  testConnection();
}

// Test LocalAI connection
async function testConnection() {
  const btn = uiElements.testBtn;
  const originalText = btn.textContent;
  btn.disabled = true;
  btn.textContent = t('testing', appState.currentLanguage);

  try {
    const response = await fetch(appState.localAIEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: appState.localAIModel || 'mistral',
        messages: [{ role: 'user', content: 'health-check' }],
        max_tokens: 8,
        temperature: 0.1
      })
    });

    appState.isConnected = response.ok;
    updateConnectionStatus();
  } catch (error) {
    appState.isConnected = false;
    updateConnectionStatus();
    console.error('Connection test failed:', error);
  } finally {
    btn.disabled = false;
    btn.textContent = originalText;
  }
}

// Check LocalAI connection on load
async function checkLocalAIConnection() {
  try {
    const response = await fetch(appState.localAIEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: appState.localAIModel || 'mistral',
        messages: [{ role: 'user', content: 'ping' }],
        max_tokens: 8,
        temperature: 0.1
      })
    });
    appState.isConnected = response.ok;
    updateConnectionStatus();
  } catch (error) {
    appState.isConnected = false;
    updateConnectionStatus();
  }
}

// Update connection status display
function updateConnectionStatus() {
  const statusIndicator = document.querySelector('.status-indicator');
  if (statusIndicator) {
    statusIndicator.className = `status-indicator ${appState.isConnected ? 'connected' : 'disconnected'}`;
    uiElements.connectionStatus.textContent = appState.isConnected ? 
      t('connected', appState.currentLanguage) : 
      t('disconnected', appState.currentLanguage);
  }
}

// Update language display
function updateLanguageDisplay() {
  document.documentElement.lang = appState.currentLanguage;
}

// Show error
function showError(message) {
  uiElements.resultsSection.style.display = 'block';
  uiElements.resultCopy.textContent = message;
  uiElements.resultMessage.textContent = t('error', appState.currentLanguage);
}

// Start app
document.addEventListener('DOMContentLoaded', initApp);

export default {
  initApp,
  appState
};
