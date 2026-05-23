export const STORE = {
  name: import.meta.env.VITE_STORE_NAME || 'Chamunda Consumer Shopee',
  address:
    import.meta.env.VITE_STORE_ADDRESS ||
    'Near Chamunda Mata Temple, Main Market Road, Ahmedabad, Gujarat 380001',
  phone: import.meta.env.VITE_STORE_PHONE || '+91 98765 43210',
  hours: import.meta.env.VITE_STORE_HOURS || 'Mon–Sun: 7:00 AM – 10:00 PM',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210',
  lat: parseFloat(import.meta.env.VITE_MAP_LAT || '23.0225'),
  lng: parseFloat(import.meta.env.VITE_MAP_LNG || '72.5714'),
  googleMapsUrl:
    import.meta.env.VITE_GOOGLE_MAPS_URL ||
    'https://www.google.com/maps/search/?api=1&query=23.0225,72.5714',
};

export const CATEGORIES = [
  'Grains, Flours & Staples',
  'Pulses & Dals',
  'Cooking Oils & Ghee',
  'Spices, Condiments & Sugar',
  'Dairy, Bakery & Beverages',
  'Packaged Foods & Snacks',
  'Household, Soap & Personal Care',
];

export const CATEGORY_ICONS = {
  'Grains, Flours & Staples': '🌾',
  'Pulses & Dals': '🫘',
  'Cooking Oils & Ghee': '🫒',
  'Spices, Condiments & Sugar': '🌶️',
  'Dairy, Bakery & Beverages': '🥛',
  'Packaged Foods & Snacks': '🍪',
  'Household, Soap & Personal Care': '🧼',
};

export const SORT_OPTIONS = [
  { value: 'name-asc', label: 'Name (A–Z)' },
  { value: 'name-desc', label: 'Name (Z–A)' },
  { value: 'price-asc', label: 'Price (Low to High)' },
  { value: 'price-desc', label: 'Price (High to Low)' },
  { value: 'newest', label: 'Newest First' },
];

export const TRUST_BADGES = [
  { title: 'Fresh Stock Daily', desc: 'Quality groceries for your family' },
  { title: 'Fair Local Prices', desc: 'Transparent MRP-style pricing' },
  { title: 'WhatsApp Orders', desc: 'Order in seconds from your phone' },
  { title: 'Trusted Neighbourhood Shop', desc: 'Serving the community with care' },
];
