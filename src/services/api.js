// ============================================
// IntentFlow – API Service Layer
// Supports live backend (e.g., http://127.0.0.1:5000/api/...)
// with automatic fallback to mock data when backend is offline.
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

const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL || 'http://127.0.0.1:5000/api';

// Helper for simulated delay when in mock mode
const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

// Generic fetch wrapper with automatic timeout and fallback
async function fetchFromBackend(endpoint, options = {}) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000); // 2s timeout

    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });
    clearTimeout(timeoutId);

    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    return await res.json();
  } catch (error) {
    // Backend offline or endpoint not ready -> returns null so fallback is used
    return null;
  }
}

// ---- User ----
export async function getUser() {
  const backendData = await fetchFromBackend('/user');
  if (backendData) return backendData;

  await delay(150);
  return { ...user };
}

// ---- Categories ----
export async function getCategories() {
  const backendData = await fetchFromBackend('/categories');
  if (backendData) return backendData;

  await delay(200);
  return [...categories];
}

// ---- Content ----
export async function getContent(filters = {}) {
  const queryParams = new URLSearchParams();
  if (filters.category) queryParams.append('category', filters.category);
  if (filters.subcategory) queryParams.append('subcategory', filters.subcategory);
  if (filters.search || filters.query) queryParams.append('search', filters.search || filters.query);
  if (filters.featured) queryParams.append('featured', 'true');

  const endpoint = `/content${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
  const backendData = await fetchFromBackend(endpoint);
  if (backendData) return backendData;

  // Fallback mock logic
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
  const backendData = await fetchFromBackend(`/content/${id}`);
  if (backendData) return backendData;

  await delay(200);
  const item = contentItems.find((c) => c.id === id);
  if (!item) {
    return { ...contentItems[0] };
  }
  return { ...item };
}

// ---- Recommendations ----
export async function getRecommendations(intent) {
  const backendData = await fetchFromBackend(`/recommendations?intent=${intent || ''}`);
  if (backendData) return backendData;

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
  const backendData = await fetchFromBackend('/picked-for-session');
  if (backendData) return backendData;

  await delay(200);
  return [...pickedForSession];
}

// ---- Intent ----
export async function getIntentMessage(intent = 'default') {
  const backendData = await fetchFromBackend(`/intent-message?intent=${intent}`);
  if (backendData) return backendData;

  await delay(150);
  const key = (intent || 'default').toLowerCase();
  return intentMessages[key] || intentMessages.default;
}

// ---- Session Metrics & Journey ----
export async function getSessionMetrics() {
  const backendData = await fetchFromBackend('/session-metrics');
  if (backendData) return backendData;

  await delay(200);
  return { ...sessionMetrics };
}

export async function getJourneySteps() {
  const backendData = await fetchFromBackend('/journey-steps');
  if (backendData) return backendData;

  await delay(150);
  return [...journeySteps];
}

// ---- Impact Metrics ----
export async function getImpactMetrics() {
  const backendData = await fetchFromBackend('/impact-metrics');
  if (backendData) return backendData;

  await delay(250);
  return Array.isArray(impactMetrics) ? [...impactMetrics] : Object.values(impactMetrics);
}

// ---- Safety Info ----
export async function getSafetyInfo() {
  const backendData = await fetchFromBackend('/safety-info');
  if (backendData) return backendData;

  await delay(150);
  return { ...safetyInfo };
}

// ---- Actions ----
export async function confirmAction(itemId) {
  const backendData = await fetchFromBackend('/confirm-action', {
    method: 'POST',
    body: JSON.stringify({ itemId, timestamp: new Date().toISOString() }),
  });
  if (backendData) return backendData;

  await delay(600);
  return {
    success: true,
    itemId,
    timestamp: new Date().toISOString(),
    message: 'Action confirmed successfully with full confidence.',
  };
}

export async function submitSessionFeedback(feedback) {
  const backendData = await fetchFromBackend('/feedback', {
    method: 'POST',
    body: JSON.stringify({ feedback, timestamp: new Date().toISOString() }),
  });
  if (backendData) return backendData;

  await delay(400);
  return {
    success: true,
    message: 'Thank you for your feedback.',
  };
}
