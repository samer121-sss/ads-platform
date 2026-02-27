/**
 * Meta Optimizer Module
 * Optimizes content for Meta platforms (Facebook, Instagram)
 */

export function optimizeForMeta(copy, goal = 'awareness') {
  const optimizations = {
    awareness: (text) => {
      return text.replace(/(learn|discover|find out)/gi, 'See')
        .substring(0, 125) + '...' || text;
    },
    traffic: (text) => {
      return text.replace(/(visit|go to|check out)/gi, 'Click')
        .substring(0, 125) + '...' || text;
    },
    leads: (text) => {
      return text.replace(/(sign up|register|join)/gi, 'Get Started')
        .substring(0, 125) + '...' || text;
    },
    sales: (text) => {
      return text.replace(/(buy|purchase|order)/gi, 'Shop')
        .substring(0, 125) + '...' || text;
    },
    engagement: (text) => {
      return text.replace(/(comment|like|share)/gi, 'Engage')
        .substring(0, 125) + '...' || text;
    },
    appinstall: (text) => {
      return text.replace(/(download|install|get)/gi, 'Download')
        .substring(0, 125) + '...' || text;
    }
  };
  
  const optimizer = optimizations[goal] || optimizations.awareness;
  return optimizer(copy);
}

export function generateMetaHeadline(copy, length = 30) {
  const words = copy.split(' ');
  let headline = '';
  
  for (const word of words) {
    if ((headline + ' ' + word).length <= length) {
      headline += (headline ? ' ' : '') + word;
    } else {
      break;
    }
  }
  
  return headline;
}

export function generateMetaDescription(copy, length = 90) {
  return copy.substring(0, length).trim() + (copy.length > length ? '...' : '');
}

export function optimizeForFacebook(content) {
  return {
    headline: generateMetaHeadline(content.copy, 40),
    description: generateMetaDescription(content.copy, 125),
    copy: optimizeForMeta(content.copy, content.goal),
    hashtags: ['#MarketingAI', '#FacebookAds', '#MetaAds'],
    imageText: content.copy.substring(0, 90),
    callToAction: 'LEARN_MORE'
  };
}

export function optimizeForInstagram(content) {
  const caption = content.copy + '\n\n#MarketingAI #InstagramAds #SocialMedia';
  return {
    caption,
    hashtags: extractHashtags(caption),
    mentions: extractMentions(caption),
    alt_text: generateMetaHeadline(content.copy, 125),
    callToAction: 'LEARN_MORE'
  };
}

export function optimizeForTikTok(content) {
  return {
    caption: content.copy.substring(0, 150),
    hashtags: ['#MarketingAI', '#TikTokAds', '#FYP', '#Viral'],
    sounds: ['Original Sound'],
    aspectRatio: '9:16',
    duration: '15-60 seconds'
  };
}

function extractHashtags(text) {
  return (text.match(/#\w+/g) || []).slice(0, 10);
}

function extractMentions(text) {
  return text.match(/@\w+/g) || [];
}

export function generateABTestVariants(content, count = 2) {
  const variants = [];
  
  for (let i = 0; i < count; i++) {
    const variant = {
      ...content,
      id: `variant_${i + 1}`,
      copy: modifyForVariant(content.copy, i),
      version: i + 1
    };
    variants.push(variant);
  }
  
  return variants;
}

function modifyForVariant(copy, index) {
  const modifications = [
    (c) => c.toUpperCase(),
    (c) => c.replace(/\./g, '!\n'),
    (c) => `"${c}"`
  ];
  
  const modify = modifications[index % modifications.length];
  return modify(copy);
}

export function getMetaRecommendations(goal = 'awareness') {
  const recommendations = {
    awareness: {
      bidStrategy: 'Impressions',
      audience: 'Broad audience, 18-65+',
      placement: 'All placements',
      budget: 'Daily $5-20'
    },
    traffic: {
      bidStrategy: 'Link Clicks',
      audience: 'Similar to website visitors',
      placement: 'Feed + Stories',
      budget: 'Daily $10-50'
    },
    leads: {
      bidStrategy: 'Lead Form',
      audience: 'Interested in services',
      placement: 'Feed + Instant Experience',
      budget: 'Daily $10-30'
    },
    sales: {
      bidStrategy: 'Conversion (Purchase)',
      audience: 'Past website visitors',
      placement: 'Feed + Marketplace',
      budget: 'Daily $20-100'
    },
    engagement: {
      bidStrategy: 'Engagement',
      audience: 'Page followers + Similar',
      placement: 'All placements',
      budget: 'Daily $5-15'
    },
    appinstall: {
      bidStrategy: 'App Installs',
      audience: 'Platform users',
      placement: 'App Store placement',
      budget: 'Daily $10-40'
    }
  };
  
  return recommendations[goal] || recommendations.awareness;
}

export function estimateBudget(goal = 'awareness', region = 'US', days = 7) {
  const baseCPC = {
    awareness: 0.15,
    traffic: 0.30,
    leads: 0.50,
    sales:2.00,
    engagement: 0.10,
    appinstall: 0.75
  };
  
  const regionalMultiplier = {
    US: 1.0,
    EU: 0.9,
    LATAM: 0.5,
    ASIA: 0.4
  };
  
  const multiplier = regionalMultiplier[region] || 1.0;
  const baseBudget = baseCPC[goal] || baseCPC.awareness;
  const estimatedClicks = (100 * multiplier);
  const totalBudget = estimatedClicks * baseBudget * days;
  
  return {
    estimatedCPC: (baseBudget * multiplier).toFixed(2),
    estimatedClicks,
    estimatedImpressions: estimatedClicks * 20,
    estimatedCTR: '3.5%',
    totalBudget: totalBudget.toFixed(2),
    dailyBudget: (totalBudget / days).toFixed(2)
  };
}

export default {
  optimizeForMeta,
  generateMetaHeadline,
  generateMetaDescription,
  optimizeForFacebook,
  optimizeForInstagram,
  optimizeForTikTok,
  generateABTestVariants,
  getMetaRecommendations,
  estimateBudget
};
