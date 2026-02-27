/**
 * Creative Specifications Module
 * Analyzes and optimizes ad content based on best practices
 */

export function analyzeCreativeSpecs(copy, platform = 'social') {
  const specs = {
    social: {
      maxLength: 280,
      idealLength: 150,
      keywords: ['click', 'discover', 'learn', 'join', 'today']
    },
    email: {
      maxLength: 100,
      idealLength: 50,
      keywords: ['exclusive', 'limited', 'offer', 'special']
    },
    search: {
      maxLength: 80,
      idealLength: 50,
      keywords: ['best', 'free', 'new', 'save', 'buy']
    }
  };
  
  const spec = specs[platform] || specs.social;
  const length = copy.length;
  const lengthScore = length <= spec.maxLength ? 100 : Math.max(0, 100 - ((length - spec.maxLength) * 10));
  
  return {
    platform,
    length,
    maxLength: spec.maxLength,
    idealLength: spec.idealLength,
    lengthScore,
    containsEmoji: /[\u{1F300}-\u{1F9FF}]/gu.test(copy),
    hasCallToAction: /click|tap|learn|discover|register|buy|download|sign up|try|get|join|start/i.test(copy),
    hasUrgency: /limited|today|now|urgent|hurry|expires?|don't miss|quickly|asap|exclusive/i.test(copy),
    complexity: calculateComplexity(copy),
    readabilityScore: calculateReadability(copy)
  };
}

function calculateComplexity(text) {
  const words = text.split(/\s+/).length;
  const avgWordLength = text.replace(/\s+/g, '').length / (words || 1);
  return Math.round(avgWordLength);
}

function calculateReadability(text) {
  const sentences = (text.match(/[.!?]+/g) || []).length || 1;
  const words = text.split(/\s+/).length;
  const syllables = (text.match(/[aeiouy]/gi) || []).length;
  
  // Flesch Reading Ease approximation
  const score = 206.835 - (1.015 * (words / sentences)) - (84.6 * (syllables / words));
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function optimizeForPlatform(copy, platform = 'social') {
  let optimized = copy.trim();
  
  const optimizations = {
    social: () => {
      // Add engagement elements
      if (!/[#@]/g.test(optimized)) {
        optimized = optimized.slice(0, 230) + ' #MarketingAI';
      }
      return optimized;
    },
    email: () => {
      // Subject line optimization
      return optimized.toUpperCase().slice(0, 100);
    },
    search: () => {
      // Remove filler words for search ads
      return optimized
        .replace(/\b(the|a|an|and|or|but)\b/gi, ' ')
        .replace(/\s+/g, ' ')
        .slice(0, 80);
    }
  };
  
  const optimizer = optimizations[platform] || optimizations.social;
  return optimizer();
}

export function generateVariations(copy, count = 3) {
  const variations = [copy];
  
  const strategies = [
    (c) => c.replace(/\b(click|tap|discover)\b/gi, 'Explore'),
    (c) => c.slice(0, Math.floor(c.length * 0.85)) + '...',
    (c) => c.replace(/([.!?])/g, '!\n$1').split('\n')[0]
  ];
  
  for (let i = 1; i < count && i < strategies.length; i++) {
    variations.push(strategies[i](copy));
  }
  
  return variations;
}

export function validateCopy(copy) {
  const issues = [];
  
  if (copy.length < 10) issues.push('Copy too short');
  if (copy.length > 500) issues.push('Copy too long');
  if (!/[A-Z]/.test(copy)) issues.push('No capital letters');
  if (!/[.!?]/.test(copy)) issues.push('No punctuation');
  if (!/\b(click|tap|download|buy|sign|register|discover|learn)\b/i.test(copy)) issues.push('Missing CTA');
  
  return {
    isValid: issues.length === 0,
    issues,
    score: Math.max(0, 100 - (issues.length * 20))
  };
}

export default {
  analyzeCreativeSpecs,
  optimizeForPlatform,
  generateVariations,
  validateCopy
};
