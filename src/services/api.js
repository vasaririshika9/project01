// ============================================
// IntentFlow – API Service Layer
// Clean service layer supporting real API integration or mock data
// ============================================

import {
  user,
  categories,
  contentItems,
  pickedForSession,
  sessionMetrics,
  impactMetrics,
  journeySteps,
  safetyInfo,
  intentMessages,
} from '../data/mockData';

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

// ---- User ----
export async function getUser() {
  await delay(150);
  return { ...user };
}

// ---- Categories ----
export async function getCategories() {
  await delay(200);
  return [...categories];
}

// ---- Content ----
export async function getContent(filters = {}) {
  await delay(250);
  let items = [...contentItems];

  if (filters.category && filters.category !== 'all') {
    const cat = filters.category.toLowerCase();
    items = items.filter((item) => item.category?.toLowerCase() === cat || item.subcategory?.toLowerCase() === cat);
  }
  if (filters.subcategory && filters.subcategory !== 'all') {
    const sub = filters.subcategory.toLowerCase();
    items = items.filter((item) => item.subcategory?.toLowerCase() === sub);
  }
  if (filters.search || filters.query) {
    const q = (filters.search || filters.query).toLowerCase();
    items = items.filter(
      (item) =>
        item.title?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.league?.toLowerCase().includes(q) ||
        item.tags?.some((tag) => tag.toLowerCase().includes(q))
    );
  }
  if (filters.featured) {
    items = items.filter((item) => item.featured);
  }

  return items;
}

export async function getContentById(id) {
  await delay(200);
  const item = contentItems.find((c) => c.id === id);
  if (!item) {
    // Graceful fallback to first football item instead of crash
    return { ...contentItems[0] };
  }
  return { ...item };
}

// ---- Recommendations ----
export async function getRecommendations(intent) {
  await delay(250);
  if (intent === 'football') {
    return contentItems.filter((c) => c.subcategory === 'football');
  }
  if (intent === 'basketball') {
    return contentItems.filter((c) => c.subcategory === 'basketball');
  }
  if (intent === 'games') {
    return contentItems.filter((c) => c.category === 'games');
  }
  return [...pickedForSession];
}

export async function getPickedForSession() {
  await delay(200);
  return [...pickedForSession];
}

// ---- Intent ----
export async function getIntentMessage(intent = 'default') {
  await delay(150);
  const key = (intent || 'default').toLowerCase();
  return intentMessages[key] || intentMessages.default;
}

// ---- Session Metrics & Journey ----
export async function getSessionMetrics() {
  await delay(200);
  return { ...sessionMetrics };
}

export async function getJourneySteps() {
  await delay(150);
  return [...journeySteps];
}

// ---- Impact Metrics ----
export async function getImpactMetrics() {
  await delay(250);
  return Array.isArray(impactMetrics) ? [...impactMetrics] : Object.values(impactMetrics);
}

// ---- Safety Info ----
export async function getSafetyInfo() {
  await delay(150);
  return { ...safetyInfo };
}

// ---- Actions (Simulated) ----
export async function confirmAction(itemId) {
  await delay(600);
  return {
    success: true,
    itemId,
    timestamp: new Date().toISOString(),
    message: 'Action confirmed successfully with full confidence.',
  };
}

export async function submitSessionFeedback(feedback) {
  await delay(400);
  return {
    success: true,
    message: 'Thank you for your feedback.',
  };
}
