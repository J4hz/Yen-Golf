/*
  YEN Golf — API Client
  Equivalent of frontend/src/api/axios.js

  All API calls are commented out and replaced with mock data in each page.
  To re-enable, un-comment the relevant sections and remove the mock data.
*/

const API_BASE_URL = 'http://localhost:8000/api';

/*
// ---- Fetch wrapper ----
async function apiFetch(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  };

  // Add auth token if available
  // const token = localStorage.getItem('token');
  // if (token) config.headers['Authorization'] = `Bearer ${token}`;

  try {
    const res = await fetch(url, config);
    if (res.status === 401) { console.error('Unauthorized'); }
    if (res.status === 404) { console.error('Not found'); }
    if (res.status >= 500) { console.error('Server error'); }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  } catch (err) {
    console.error('API error:', err);
    throw err;
  }
}

// ---- API endpoints ----

// GET /testimonials/?featured=true
async function getFeaturedTestimonials() {
  return apiFetch('/testimonials/?featured=true');
}

// GET /media/?featured=true
async function getFeaturedMedia() {
  return apiFetch('/media/?featured=true');
}

// GET /past-cohorts/
async function getPastCohorts() {
  return apiFetch('/past-cohorts/');
}

// GET /partners/
async function getPartners() {
  return apiFetch('/partners/');
}

// GET /newsletters/
async function getNewsletters() {
  return apiFetch('/newsletters/');
}

// GET /settings/
async function getSiteSettings() {
  return apiFetch('/settings/');
}

// GET /packages/
async function getPackages() {
  return apiFetch('/packages/');
}

// GET /tournaments/
async function getTournaments() {
  return apiFetch('/tournaments/');
}

// POST /contact/
async function submitContactForm(data) {
  return apiFetch('/contact/', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// POST /registrations/
async function submitRegistration(data) {
  return apiFetch('/registrations/', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export {
  getFeaturedTestimonials,
  getFeaturedMedia,
  getPastCohorts,
  getPartners,
  getNewsletters,
  getSiteSettings,
  getPackages,
  getTournaments,
  submitContactForm,
  submitRegistration,
};
*/

// ---- Mock data used while API is disconnected ----
const MOCK = {
  siteSettings: {
    contact_email: 'golf@yenafrica.net',
    contact_phone: '+254 722 123 456',
    contact_address: 'Runda Mall, Kiambu Road, Nairobi, Kenya',
    current_cohort_number: 106,
  },
  testimonials: [
    {
      id: 1,
      name: 'John Mwangi',
      company: 'Tech Solutions Ltd',
      quote: 'The YEN Golf program transformed my game completely. Professional instructors and excellent facilities!',
      photo_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces',
      cohort_number: 95,
    },
    {
      id: 2,
      name: 'Sarah Kamau',
      company: 'Marketing Agency',
      quote: 'Best golf training experience in Kenya! The weekend program fit perfectly with my work schedule.',
      photo_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces',
      cohort_number: 98,
    },
    {
      id: 3,
      name: 'David Omondi',
      company: 'Nairobi Capital Group',
      quote: 'I went from zero golf knowledge to confidently playing 18 holes in just 3 cohorts. Incredible coaches!',
      photo_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces',
      cohort_number: 102,
    },
  ],
  pastCohorts: [
    {
      id: 1, cohort_number: 105,
      location: 'Windsor Golf Hotel', start_date: '2025-03-01',
      number_of_participants: 26,
      description: 'Excellent weekend training with enthusiastic participants.',
      thumbnail_url: 'https://images.unsplash.com/photo-1593115044863-aa18c31c8d47?w=400&h=240&fit=crop',
    },
    {
      id: 2, cohort_number: 104,
      location: 'Golf Park Kenya', start_date: '2025-02-15',
      number_of_participants: 18,
      description: 'Great turnout for our affordable weekend program.',
      thumbnail_url: 'https://images.unsplash.com/photo-1547153760-18fc67324c98?w=400&h=240&fit=crop',
    },
    {
      id: 3, cohort_number: 103,
      location: 'Windsor Golf Hotel', start_date: '2025-01-18',
      number_of_participants: 22,
      description: 'Perfect weather and great progress from all participants.',
      thumbnail_url: 'https://images.unsplash.com/photo-1535131684832-9219178c7c5c?w=400&h=240&fit=crop',
    },
  ],
  packages: [
    {
      id: 1, name: 'Windsor Golf Hotel',
      price_kes: 15000, slots_per_day: 12,
      days_available: 'Saturday, Sunday',
      location: 'Windsor Golf Hotel & Country Club',
      description: 'Premium 2-day training package at Windsor Golf Hotel with world-class facilities, expert instructors, equipment, lunch, and green fees included.',
    },
    {
      id: 2, name: 'Golf Park Kenya',
      price_kes: 8500, slots_per_day: 15,
      days_available: 'Saturday, Sunday',
      location: 'Golf Park Kenya, Nairobi',
      description: 'Affordable 2-day training package at Golf Park Kenya. Ideal for beginners. Includes equipment rental, instruction, and lunch.',
    },
  ],
  mediaArticles: [
    {
      id: 1, title: 'YEN Golf Launches New Training Program',
      publication: 'Daily Nation', publication_date: '2024-01-15',
      excerpt: "Kenya's premier golf academy announces innovative training approach for beginners and professionals.",
      external_url: 'https://nation.africa',
      image_url: 'https://images.unsplash.com/photo-1611270629969-0b1c1f8c8c4e?w=400&h=240&fit=crop',
    },
    {
      id: 2, title: 'Golf Excellence: YEN Golf Academy Success Story',
      publication: 'Standard Media', publication_date: '2024-01-10',
      excerpt: 'How YEN Golf is transforming Kenya\'s golf landscape with world-class training programs.',
      external_url: 'https://standardmedia.co.ke',
      image_url: 'https://images.unsplash.com/photo-1587466269995-9cf0491605f7?w=400&h=240&fit=crop',
    },
  ],
  partners: [
    { id: 1, name: 'Windsor Golf Hotel' },
    { id: 2, name: 'Golf Park Kenya' },
    { id: 3, name: 'Bible Society of Kenya' },
    { id: 4, name: 'Safaricom' },
  ],
};
