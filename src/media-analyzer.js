/**
 * Media Analyzer Module
 * Analyzes image, video, and media recommendations for ads
 */

export function analyzeMedia(type = 'image') {
  const recommendations = {
    image: {
      dimensions: '1200x628',
      formats: ['PNG', 'JPG', 'WEBP'],
      maxSize: '5MB',
      tips: [
        'Use high-contrast colors',
        'Place main element in center',
        'Include text overlay with brand color',
        'Avoid too much text (max 20% of image)',
        'Test on mobile view'
      ]
    },
    video: {
      duration: '15-30 seconds',
      formats: ['MP4', 'WEBM', 'MOV'],
      maxSize: '100MB',
      tips: [
        'Hook in first 3 seconds',
        'Use captions (no sound)',
        'Include brand logo at end',
        'Test on mobile (vertical)',
        'Include CTA in video'
      ]
    },
    carousel: {
      cards: '3-5',
      format: 'Square 1:1 or Portrait 9:16',
      maxSize: '10MB per card',
      tips: [
        'Tell story across cards',
        'Strong hook on first card',
        'CTA on last card',
        'Consistent branding',
        'Mix text and visual'
      ]
    }
  };
  
  return recommendations[type] || recommendations.image;
}

export function getImageOptimizations(platform = 'social') {
  const optimizations = {
    facebook: {
      aspectRatio: '1.91:1',
      imageDimensions: '1200x628',
      maxTextPercentage: 20
    },
    instagram: {
      aspectRatio: '1:1',
      imageDimensions: '1080x1080',
      maxTextPercentage: 20
    },
    twitter: {
      aspectRatio: '16:9',
      imageDimensions: '1200x675',
      maxTextPercentage: 25
    },
    linkedin: {
      aspectRatio: '4:3',
      imageDimensions: '1200x900',
      maxTextPercentage: 20
    },
    tiktok: {
      aspectRatio: '9:16',
      imageDimensions: '1080x1920',
      maxTextPercentage: 30
    }
  };
  
  return optimizations[platform] || optimizations.facebook;
}

export function getColorRecommendations(industry = 'tech') {
  const colors = {
    tech: ['#0066CC', '#FF6600', '#00CC99'],
    finance: ['#003300', '#CC0000', '#FFCC00'],
    health: ['#0099CC', '#FFFFFF', '#009999'],
    beauty: ['#FF66CC', '#FF99FF', '#FFCCFF'],
    food: ['#FF6600', '#FF9933', '#FFCC00'],
    retail: ['#CC0000', '#FFFFFF', '#000000'],
    travel: ['#0066FF', '#00CCFF', '#FF6699']
  };
  
  return colors[industry] || colors.tech;
}

export function analyzeContrast(bgColor, textColor) {
  // Simple contrast ratio calculation (WCAG)
  function getLuminance(color) {
    const rgb = parseInt(color.substring(1), 16);
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >> 8) & 0xff;
    const b = (rgb >> 0) & 0xff;
    
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? (luminance + 0.05) / 0.05 : 0.05 / (luminance + 0.05);
  }
  
  const l1 = getLuminance(bgColor);
  const l2 = getLuminance(textColor);
  const contrast = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  
  return {
    ratio: contrast.toFixed(2),
    wcagAA: contrast >= 4.5,
    wcagAAA: contrast >= 7,
    level: contrast >= 7 ? 'AAA' : contrast >= 4.5 ? 'AA' : 'Fail'
  };
}

export function generateMediaBrief(campaign) {
  return `
# Media Production Brief
Brand: ${campaign.brand}
Goal: ${campaign.goal}
Platform: ${campaign.platform}
Audience: ${campaign.audience}

## Creative Direction
- Main Message: ${campaign.description}
- Tone: Professional and engaging
- Format: Video or Image recommended

## Technical Specs
${JSON.stringify(getImageOptimizations(campaign.platform), null, 2)}

## Color Palette
${getColorRecommendations(campaign.industry || 'tech').join(', ')}

## Key Elements
- Brand Logo (top right)
- Product/Service (center)
- Call-to-Action (bottom)
- Contact Info (footer)
  `.trim();
}

export default {
  analyzeMedia,
  getImageOptimizations,
  getColorRecommendations,
  analyzeContrast,
  generateMediaBrief
};
