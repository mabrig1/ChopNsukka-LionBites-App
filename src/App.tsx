import React, { useState, useEffect, useMemo } from 'react';
import {
  MapPin,
  Search,
  Flame,
  Clock,
  Users,
  ShoppingBag,
  ChevronDown,
  ChevronRight,
  Star,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Copy,
  Check,
  Gift,
  MessageCircle,
  Building2,
  Bike,
  Sparkles,
  Store,
  Receipt,
  X,
  AlertCircle,
  CalendarClock,
  Phone,
  ShieldCheck,
  TrendingUp,
  ToggleLeft,
  ToggleRight,
  UtensilsCrossed,
  ArrowLeft,
  Share2,
  Zap,
  Wallet,
  Award,
  Heart,
  SlidersHorizontal,
  ShoppingBasket,
  Lock,
  KeyRound,
  PackageCheck,
  PlusCircle,
  Navigation,
  Tag,
  Banknote,
  RefreshCw
} from 'lucide-react';

// --- NSUKKA LANDMARK & LODGE ZONES (v2.0 EXPANDED) ---
const NSUKKA_ZONES = [
  {
    zone: 'UNN Campus',
    badge: 'Campus Core',
    gateNote: 'Enter via UNN Main Gate / Okpara Axis',
    landmarks: [
      'Mary Slessor Hostel',
      'Bello Hostel',
      "Awolowo Porter's Lodge",
      "Zik's Flats",
      'SUB / Franco Axis'
    ]
  },
  {
    zone: 'Hilltop',
    badge: 'Student Hub',
    gateNote: 'Hilltop Gate / Greenland Tarred Road',
    landmarks: [
      'Greenland Lodge',
      'Divine Favour Lodge',
      'Silicon Valley Axis'
    ]
  },
  {
    zone: 'Odenigwe',
    badge: 'Off-Campus',
    gateNote: 'Odenigwe Road via St. Peters',
    landmarks: [
      'Royal Villa Lodge',
      'Peace Lodge',
      'Odenigwe Roundabout'
    ]
  },
  {
    zone: 'Odim Gate',
    badge: 'Faculty Gate',
    gateNote: 'Physical Sciences / Engineering Odim Access',
    landmarks: [
      'Engineering & Physical Sciences Gate',
      'Odim Executive Lodge'
    ]
  },
  {
    zone: 'Behind Flat & Onuiyi',
    badge: 'Town & Onuiyi',
    gateNote: 'Onuiyi Link / Enugu Road Corridor',
    landmarks: [
      'Behind Hostel Onuiyi',
      'Green House / Alphonsus',
      'Enugu Road / Peace Park'
    ]
  }
];

// --- LIVE HOSTEL DROP POOLS ---
const INITIAL_LODGE_POOLS = [
  {
    id: 'pool-1',
    title: 'Hilltop Greenland Pool',
    zone: 'Hilltop',
    landmark: 'Greenland Lodge',
    joined: 3,
    capacity: 4,
    fee: 150,
    secondsLeft: 465, // 07:45
    members: ['Chidi O.', 'Amaka N.', 'Ifeanyi K.']
  },
  {
    id: 'pool-2',
    title: "Mary Slessor Porter's Pool",
    zone: 'UNN Campus',
    landmark: 'Mary Slessor Hostel',
    joined: 2,
    capacity: 4,
    fee: 200,
    secondsLeft: 690, // 11:30
    members: ['Ngozi E.', 'Adaora M.']
  },
  {
    id: 'pool-3',
    title: 'Odim Engineering Gate Pool',
    zone: 'Odim Gate',
    landmark: 'Engineering & Physical Sciences Gate',
    joined: 1,
    capacity: 4,
    fee: 300,
    secondsLeft: 840, // 14:00
    members: ['Kelechi U.']
  },
  {
    id: 'pool-4',
    title: 'Odenigwe Royal Villa Pool',
    zone: 'Odenigwe',
    landmark: 'Royal Villa Lodge',
    joined: 3,
    capacity: 4,
    fee: 150,
    secondsLeft: 380, // 06:20
    members: ['Ebuka S.', 'Favour C.', 'Somto P.']
  }
];

// --- FOOD CATEGORIES ---
const CATEGORIES = [
  { id: 'all', label: 'All Spots', emoji: '🦁' },
  { id: 'okpa', label: 'Okpa & Local', emoji: '🫔' },
  { id: 'unn', label: 'UNN Bakery & Refectory', emoji: '🍞' },
  { id: 'fastfood', label: 'Fast Food', emoji: '🍗' },
  { id: 'grill', label: 'Abacha & Grill', emoji: '🔥' }
];

// --- 8 AUTHENTIC NSUKKA EATERIES (v2.0) ---
const INITIAL_EATERIES = [
  {
    id: 'nwanyi-okpa',
    name: 'Nwanyi Nsukka Okpa Spot',
    location: 'Total Roundabout, Nsukka',
    category: 'okpa',
    rating: 4.9,
    reviews: 518,
    prepTime: '10-20 mins',
    baseDelivery: 600,
    supportsPreOrder: true,
    tag: '#1 Morning Legend',
    gradient: 'from-amber-600 via-orange-600 to-yellow-500',
    emoji: '🫔',
    description: 'Steaming Bambara nut Okpa cooked in fresh banana leaves with fiery Nsukka yellow pepper and palm oil.',
    menu: [
      {
        id: 'okpa-1',
        name: 'Hot Okpa Nsukka with Goat Meat',
        description: 'Rich, steaming Okpa loaded with tender seasoned goat meat chunks & scent leaf.',
        price: 2200,
        status: 'Hot Now',
        emoji: '🫔',
        popular: true
      },
      {
        id: 'okpa-2',
        name: 'Special Okpa in Banana Leaf',
        description: 'Classic fragrant banana-leaf wrapped Okpa with boiled egg & Nsukka yellow pepper.',
        price: 1300,
        status: 'Hot Now',
        emoji: '🍃',
        popular: true
      },
      {
        id: 'okpa-3',
        name: 'Chilled Zobo (Pineapple & Ginger)',
        description: 'Ice-cold hibiscus drink brewed with fresh ginger, cloves, and sweet pineapple.',
        price: 700,
        status: 'Fresh Batch',
        emoji: '🥤',
        popular: false
      }
    ]
  },
  {
    id: 'unn-vte',
    name: 'UNN VTE Bread Bakery',
    location: 'UNN Campus Core',
    category: 'unn',
    rating: 4.9,
    reviews: 782,
    prepTime: '15-25 mins',
    baseDelivery: 600,
    supportsPreOrder: true,
    tag: 'Campus Icon',
    gradient: 'from-[#065F46] via-[#047857] to-amber-500',
    emoji: '🍞',
    description: 'Hot out of the UNN Vocational Technical Education ovens! Pillowy campus loaves & golden pastries.',
    menu: [
      {
        id: 'vte-1',
        name: 'Hot VTE Jumbo Sliced Bread',
        description: 'Oven-warm buttery UNN VTE family sliced loaf—rush hour favorite across all hostels.',
        price: 1500,
        status: 'Hot Now',
        emoji: '🍞',
        popular: true
      },
      {
        id: 'vte-2',
        name: 'VTE Sardine & Butter Roll',
        description: 'Soft golden brioche roll baked with savoury sardine & rich butter glaze.',
        price: 1800,
        status: 'Fresh Batch',
        emoji: '🥖',
        popular: true
      },
      {
        id: 'vte-3',
        name: 'Meat Pie & Milky Doughnut',
        description: 'Flaky minced-beef meat pie paired with a sugar-dusted milky ring doughnut.',
        price: 1600,
        status: 'Hot Now',
        emoji: '🥟',
        popular: false
      }
    ]
  },
  {
    id: 'chitis-unn',
    name: 'Chitis Restaurant - Akenzua Refectory',
    location: 'Akenzua / SUB Axis, UNN',
    category: 'unn',
    rating: 4.8,
    reviews: 645,
    prepTime: '15-25 mins',
    baseDelivery: 600,
    supportsPreOrder: false,
    tag: 'Refectory King',
    gradient: 'from-emerald-800 via-teal-700 to-emerald-600',
    emoji: '🍛',
    description: 'The heartbeat of campus dining near Akenzua! Famous smoky jollof, swallow combos, and between-class fuel.',
    menu: [
      {
        id: 'chitis-1',
        name: 'Smoky UNN Jollof & Fried Chicken',
        description: 'Firewood-kissed smoky jollof rice served with golden fried chicken & coleslaw.',
        price: 2500,
        status: 'Hot Now',
        emoji: '🍛',
        popular: true
      },
      {
        id: 'chitis-2',
        name: 'Egusi Soup & 2 Semovita',
        description: 'Rich melon-seed soup cooked with ugu leaves, stockfish & tender beef + 2 wraps.',
        price: 2400,
        status: 'Hot Now',
        emoji: '🍲',
        popular: true
      },
      {
        id: 'chitis-3',
        name: 'Moi-Moi & Plantain',
        description: 'Leaf-steamed savory bean pudding served alongside sweet caramelized dodo cubes.',
        price: 1700,
        status: 'Fresh Batch',
        emoji: '🍮',
        popular: false
      }
    ]
  },
  {
    id: 'chicken-republic',
    name: 'Chicken Republic - 13 Enugu Road',
    location: '13 Enugu Road, Nsukka',
    category: 'fastfood',
    rating: 4.8,
    reviews: 890,
    prepTime: '20-30 mins',
    baseDelivery: 600,
    supportsPreOrder: false,
    tag: 'Fast Food',
    gradient: 'from-red-600 via-orange-600 to-amber-500',
    emoji: '🍗',
    description: 'Soulfully spiced crispy chicken, budget-friendly Refuel combos, and hot pepper pies from Enugu Road.',
    menu: [
      {
        id: 'cr-1',
        name: 'Refuel Max Rice & Chicken',
        description: 'Generous Jollof or Fried Rice portion with 1 Soulfully Spiced Chicken piece.',
        price: 2500,
        status: 'Hot Now',
        emoji: '🍗',
        popular: true
      },
      {
        id: 'cr-2',
        name: 'Citizen Meal with Coleslaw',
        description: '2 crispy chicken pieces, Jollof/Fried rice, creamy coleslaw & 50cl PET drink.',
        price: 5200,
        status: 'Hot Now',
        emoji: '🍱',
        popular: true
      },
      {
        id: 'cr-3',
        name: 'Pepper Chicken Pie',
        description: 'Golden puff pastry stuffed with diced chicken in spicy Nigerian pepper gravy.',
        price: 1300,
        status: 'Fresh Batch',
        emoji: '🥧',
        popular: false
      }
    ]
  },
  {
    id: 'joy-nwanyi-caro',
    name: 'Joy Restaurant - Nwanyi Caro',
    location: 'University Market Road, Nsukka',
    category: 'okpa',
    rating: 4.9,
    reviews: 410,
    prepTime: '20-30 mins',
    baseDelivery: 600,
    supportsPreOrder: false,
    tag: 'Mama Put Pride',
    gradient: 'from-amber-700 via-orange-700 to-emerald-800',
    emoji: '🥘',
    description: 'Authentic Eastern home cooking loved by lecturers and students for rich traditional soups and native rice.',
    menu: [
      {
        id: 'joy-1',
        name: 'Bitterleaf Soup & Fried Fish with Fufu',
        description: 'Traditional cocoyam-thickened Onugbu soup with crispy dry-fried fish & 2 wraps fufu.',
        price: 2500,
        status: 'Hot Now',
        emoji: '🍲',
        popular: true
      },
      {
        id: 'joy-2',
        name: 'Native Jollof Rice & Goat Meat',
        description: 'Palm-oil & scent-leaf concoction rice loaded with smoked fish, ugba & goat meat.',
        price: 2800,
        status: 'Hot Now',
        emoji: '🍖',
        popular: true
      }
    ]
  },
  {
    id: 'nuels-restaurant',
    name: "Nuel's Restaurant & Bar",
    location: 'Enugu Road, Nsukka',
    category: 'fastfood',
    rating: 4.7,
    reviews: 356,
    prepTime: '25-35 mins',
    baseDelivery: 600,
    supportsPreOrder: false,
    tag: 'Executive Dining',
    gradient: 'from-[#065F46] via-slate-800 to-amber-700',
    emoji: '🍽️',
    description: 'Premium Nsukka dining serving wok-fried specials, giant peppered turkey wings, and rich seafood okro.',
    menu: [
      {
        id: 'nuel-1',
        name: 'Special Fried Rice & Peppered Turkey',
        description: 'Veggie-studded Nigerian fried rice topped with a jumbo spicy glazed turkey wing.',
        price: 5500,
        status: 'Hot Now',
        emoji: '🦃',
        popular: true
      },
      {
        id: 'nuel-2',
        name: 'Fisherman Okro Soup',
        description: 'Crunchy green okro simmered with fresh prawns, croaker fish, crab & pounded yam.',
        price: 5800,
        status: 'Fresh Batch',
        emoji: '🦐',
        popular: false
      }
    ]
  },
  {
    id: 'ugba-swiss',
    name: 'Ugba Joint & Swiss Grill',
    location: 'Onuiyi / Behind Flat Link, Nsukka',
    category: 'grill',
    rating: 4.8,
    reviews: 472,
    prepTime: '20-30 mins',
    baseDelivery: 600,
    supportsPreOrder: false,
    tag: 'Abacha & Suya Spot',
    gradient: 'from-stone-900 via-amber-800 to-orange-600',
    emoji: '🥗',
    description: 'Afternoon Abacha perfection and sizzling evening charcoal Yaji beef suya.',
    menu: [
      {
        id: 'ugba-1',
        name: 'Special Abacha African Salad with Ugba & Ponmo',
        description: 'Tossed cassava shreds in potash palm-oil emulsion with ugba, garden egg, kpomo & mackerel.',
        price: 2400,
        status: 'Hot Now',
        emoji: '🥗',
        popular: true
      },
      {
        id: 'ugba-2',
        name: 'Evening Beef Suya Platter',
        description: 'Charcoal-grilled sirloin suya dusted in roasted peanut Yaji with red onions & cabbage.',
        price: 3500,
        status: 'Hot Now',
        emoji: '🍢',
        popular: true
      }
    ]
  },
  {
    id: 'cloud9-sogo',
    name: 'Cloud9 & Sogo Grill',
    location: 'Enugu Road / Odenigwe Junction',
    category: 'grill',
    rating: 4.8,
    reviews: 512,
    prepTime: '20-35 mins',
    baseDelivery: 600,
    supportsPreOrder: false,
    tag: 'Late Night Vibes',
    gradient: 'from-slate-900 via-emerald-900 to-amber-600',
    emoji: '🌯',
    description: 'Loaded creamy double-sausage shawarmas and fiery smoky Asun goat meat combos.',
    menu: [
      {
        id: 'c9-1',
        name: 'Chicken Shawarma Double Sausage',
        description: 'Toasted Lebanese wrap packed with spiced grilled chicken, 2 sausages & garlic cream.',
        price: 2500,
        status: 'Hot Now',
        emoji: '🌯',
        popular: true
      },
      {
        id: 'c9-2',
        name: 'Asun Peppered Goat Meat & Fries',
        description: 'Smoky roasted goat meat tossed in habanero-yellow-pepper glaze with crispy yam/potato fries.',
        price: 4500,
        status: 'Hot Now',
        emoji: '🔥',
        popular: true
      }
    ]
  }
];

// --- OGIGEDIRECT: STATIONED MARKET RUNNER ITEMS ---
const OGIGE_RUNNER_ITEMS = [
  {
    id: 'ogige-1',
    name: 'Fresh Nsukka Yellow Pepper & Tomato Basket',
    category: 'Fresh Produce',
    wholesalePrice: 3000,
    runnerFee: 300,
    price: 3300,
    unit: '1 Paint Rubber Basket',
    emoji: '🌶️',
    description: 'Aromatic authentic Ose Nsukka (yellow pepper), firm Jos tomatoes & red onions bought inside Ogige.'
  },
  {
    id: 'ogige-2',
    name: 'Pure Nsukka Honey (1 Litre)',
    category: 'Local Staples',
    wholesalePrice: 4500,
    runnerFee: 450,
    price: 4950,
    unit: '1L Sealed Bottle',
    emoji: '🍯',
    description: 'Unadulterated wild Nsukka farm honey tested by our senior Ogige market runner.'
  },
  {
    id: 'ogige-3',
    name: 'Red Palm Oil (2L)',
    category: 'Cooking Oils',
    wholesalePrice: 3600,
    runnerFee: 360,
    price: 3960,
    unit: '2 Litres Keg',
    emoji: '🫗',
    description: 'Low-moisture, sweet traditional Igbo palm oil ideal for Okpa, Abacha, and Banga.'
  },
  {
    id: 'ogige-4',
    name: 'Student Garri & Local Rice Survival Bundle',
    category: 'Hostel Bulk',
    wholesalePrice: 12000,
    runnerFee: 1200,
    price: 13200,
    unit: '1 Painter Garri + 1 Painter Stone-Free Rice',
    emoji: '🌾',
    description: 'Crunchy white/yellow drinking & eba garri paired with clean Abakaliki/Adani sweet rice.'
  },
  {
    id: 'ogige-5',
    name: '6kg Cooking Gas Refill Pickup',
    category: 'Lodge Utility',
    wholesalePrice: 7800,
    runnerFee: 780,
    price: 8580,
    unit: '6kg Cylinder Pickup & Return',
    emoji: '🔥',
    description: 'Runner picks up your empty cylinder at lodge gate, fills accurate digital gauge & returns.'
  },
  {
    id: 'ogige-6',
    name: 'Freshers Hostel Bucket & Mop Kit',
    category: '100L Essentials',
    wholesalePrice: 5500,
    runnerFee: 550,
    price: 6050,
    unit: '20L Bucket + Mop + Broom + Bailing Bowl',
    emoji: '🪣',
    description: 'Zero "Jambite markup"! Heavy-duty plastic hostel move-in bundle straight from Ogige wholesale line.'
  }
];

// --- OGIGEDIRECT: CAMPUS DECLUTTER P2P ESCROW ITEMS ---
const INITIAL_DECLUTTER_ITEMS = [
  {
    id: 'dec-1',
    title: 'Hisense Bedside Fridge (90L Silver)',
    seller: 'Chukwudi A. (500L Pharmacy)',
    verified: true,
    lodge: 'Greenland Lodge, Hilltop',
    condition: 'Chills Fast • 11 Months Old',
    price: 88000,
    emoji: '🧊',
    status: 'Available', // 'Available' | 'In Escrow' | 'Released'
    escrowPin: '4829',
    description: 'Low-wattage compressor works smoothly on lodge generator and campus light. Ice box intact.'
  },
  {
    id: 'dec-2',
    title: '6x4 Mouka Foam Mattress (8-Inch High Density)',
    seller: 'kamsi O. (400L Mass Comm)',
    verified: true,
    lodge: 'Royal Villa Lodge, Odenigwe',
    condition: 'Clean Cover • No Sagging',
    price: 42000,
    emoji: '🛏️',
    status: 'Available',
    escrowPin: '7310',
    description: 'Used with waterproof protector since 200L. Super firm orthopedic support.'
  },
  {
    id: 'dec-3',
    title: '12.5kg Gas Cylinder + Camp Burner & Hose',
    seller: 'Lotanna E. (500L Mech Eng)',
    verified: true,
    lodge: 'Odim Executive Lodge, Odim Gate',
    condition: ' Brass Valve • Ready to Cook',
    price: 29500,
    emoji: '🧯',
    status: 'Available',
    escrowPin: '5592',
    description: 'Heavy steel cylinder with brass regulator and dual-ring stainless tabletop burner.'
  },
  {
    id: 'dec-4',
    title: 'Rechargeable Study Fan & LED Night Lamp',
    seller: 'munachi N. (400L Law)',
    verified: true,
    lodge: 'Behind Hostel Onuiyi',
    condition: 'Lasts 7 Hours • USB Port',
    price: 19000,
    emoji: '🪭',
    status: 'Available',
    escrowPin: '9104',
    description: 'Lifesaver during exam heat! Replaced lithium battery 2 months ago.'
  }
];

const PREORDER_SLOTS = [
  { id: 'now', label: 'Deliver Now', sub: '25 – 35 mins', icon: '⚡' },
  { id: '7:30 AM', label: '7:30 AM Drop', sub: 'Before 8am Class', icon: '🌅' },
  { id: '8:15 AM', label: '8:15 AM Drop', sub: 'Hostel Breakfast', icon: '☀️' },
  { id: '9:00 AM', label: '9:00 AM Drop', sub: 'Dept / Office Drop', icon: '🏛️' }
];

const PEPPER_LEVELS = [
  { id: 'Mild', label: 'Mild Spice', sub: 'Light aroma', emoji: '🫑' },
  { id: 'Nsukka Hot', label: 'Nsukka Hot', sub: 'Authentic Ose Nsukka', emoji: '🌶️' },
  { id: 'Extra Fire', label: 'Extra Fire', sub: 'Double Yellow Pepper!', emoji: '🔥' }
];

const MEAL_ADDONS = [
  { id: 'plantain', name: 'Extra Fried Plantain (Dodo)', price: 500, emoji: '🍌' },
  { id: 'pack', name: 'VIP Microwave Takeaway Pack', price: 200, emoji: '🥡' },
  { id: 'drink', name: 'Chilled 50cl PET Drink / Water', price: 400, emoji: '🥤' }
];

const formatNaira = (amount) => `₦${Number(amount || 0).toLocaleString('en-NG')}`;

// --- v2.1: LOCAL PERSISTENCE (wallet, basket, orders, listings survive a refresh) ---
const STORAGE_PREFIX = 'lionbites:v2:';

function usePersistentState<T>(key: string, initialValue: T | (() => T)) {
  const [value, setValue] = useState<T>(() => {
    const fallback = typeof initialValue === 'function' ? (initialValue as () => T)() : initialValue;
    try {
      const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
      return raw !== null ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    } catch {
      // storage full or blocked (private mode) — keep working in memory
    }
  }, [key, value]);

  return [value, setValue] as const;
}

const clearPersistedState = () => {
  try {
    Object.keys(window.localStorage)
      .filter((k) => k.startsWith(STORAGE_PREFIX))
      .forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // ignore
  }
};

const copyToClipboard = async (text: string) => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to legacy copy
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
};

export default function App() {
  // --- 5 MAIN NAVIGATION TABS ---
  // 'eateries' | 'ogige' | 'orders' | 'vendor' | 'rider'
  const [activeTab, setActiveTab] = useState('eateries');

  // --- HEADER & LANDMARK STATE ---
  const [selectedZone, setSelectedZone] = usePersistentState('zone', 'Hilltop');
  const [selectedLandmark, setSelectedLandmark] = usePersistentState('landmark', 'Greenland Lodge');
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  // --- LIONWALLET & LIONPOINTS REWARDS STATE ---
  const [walletBalance, setWalletBalance] = usePersistentState('walletBalance', 8500);
  const [lionPoints, setLionPoints] = usePersistentState('lionPoints', 240);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [activeReward, setActiveReward] = usePersistentState<any>('activeReward', null); // null | { type: 'free_delivery' | 'vte_voucher', label, value }
  const [walletHistory, setWalletHistory] = usePersistentState('walletHistory', [
    { id: 'tx-1', title: 'OPay Instant Top-Up', amount: '+₦10,000', time: 'Yesterday, 6:12 PM', positive: true },
    { id: 'tx-2', title: 'Nwanyi Nsukka Okpa Order', amount: '-₦1,500', time: 'Yesterday, 8:05 AM', positive: false }
  ]);

  // --- HOSTEL DROP & LIVE LODGE POOLS ---
  const [hostelDropActive, setHostelDropActive] = usePersistentState('hostelDropActive', true);
  const [lodgePools, setLodgePools] = useState(INITIAL_LODGE_POOLS);
  const [joinedPoolId, setJoinedPoolId] = useState('pool-1');
  const [isPoolDrawerOpen, setIsPoolDrawerOpen] = useState(false);

  // --- EATERIES, FILTERS & CUSTOMIZATION MODAL ---
  const [eateries, setEateries] = usePersistentState('eateries', INITIAL_EATERIES);
  const [selectedEateryId, setSelectedEateryId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filterBudget, setFilterBudget] = useState(false); // <= 2500
  const [filterHotOnly, setFilterHotOnly] = useState(false);
  const [filterFavorites, setFilterFavorites] = useState(false);
  const [favoriteEateryIds, setFavoriteEateryIds] = usePersistentState('favorites', ['nwanyi-okpa', 'unn-vte', 'chitis-unn']);
  const [deliverySchedule, setDeliverySchedule] = useState('now');

  // Meal Customization Modal State
  const [customizingTarget, setCustomizingTarget] = useState(null); // { eatery, item }
  const [customPepper, setCustomPepper] = useState('Nsukka Hot');
  const [customAddons, setCustomAddons] = useState([]);
  const [customItemNote, setCustomItemNote] = useState('');
  const [customQty, setCustomQty] = useState(1);

  // --- OGIGEDIRECT: RUNNERS & CAMPUS DECLUTTER ESCROW ---
  const [ogigeSubTab, setOgigeSubTab] = useState('runners'); // 'runners' | 'declutter'
  const [ogigeBatchWindow, setOgigeBatchWindow] = useState('2:00 PM Batch (Peace Park Hub)');
  const [declutterItems, setDeclutterItems] = usePersistentState('declutterItems', INITIAL_DECLUTTER_ITEMS);
  const [activeEscrowItem, setActiveEscrowItem] = useState(null); // Modal for Buy/Inspect with LionEscrow
  const [isListDeclutterOpen, setIsListDeclutterOpen] = useState(false);
  const [newDeclutterForm, setNewDeclutterForm] = useState({
    title: '',
    price: '',
    lodge: 'Greenland Lodge, Hilltop',
    condition: 'Clean & Working Perfectly',
    seller: 'Final Year Lion (400L)',
    emoji: '📦',
    description: ''
  });

  // --- CART & CHECKOUT ---
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = usePersistentState('cart', [
    {
      cartKey: 'okpa-1-default',
      itemId: 'okpa-1',
      eateryId: 'nwanyi-okpa',
      eateryName: 'Nwanyi Nsukka Okpa Spot',
      name: 'Hot Okpa Nsukka with Goat Meat',
      price: 2200,
      qty: 1,
      emoji: '🫔',
      optionsLabel: '🌶️ Nsukka Hot'
    },
    {
      cartKey: 'vte-1-default',
      itemId: 'vte-1',
      eateryId: 'unn-vte',
      eateryName: 'UNN VTE Bread Bakery',
      name: 'Hot VTE Jumbo Sliced Bread',
      price: 1500,
      qty: 1,
      emoji: '🍞',
      optionsLabel: 'Fresh Oven Loaf'
    }
  ]);
  const [customerName, setCustomerName] = usePersistentState('customerName', 'Mabrig K.');
  const [customerPhone, setCustomerPhone] = usePersistentState('customerPhone', '0803 456 7890');
  const [spiceNote, setSpiceNote] = usePersistentState('gateNote', 'Call immediately at lodge gate please');
  const [paymentMethod, setPaymentMethod] = useState('wallet'); // 'wallet' | 'transfer' | 'gift' | 'whatsapp'
  const [giftNote, setGiftNote] = useState('Exam success treat from Lagos! Chop bellefull 🦁');
  const [isVerifyingPayment, setIsVerifyingPayment] = useState(false);
  const [copiedText, setCopiedText] = useState('');

  // --- LIVE ORDERS + 4-DIGIT DELIVERY PIN + RIDER HUB ---
  const [orders, setOrders] = usePersistentState('orders', [
    {
      id: 'LB-9204',
      createdAt: 'Today, 9:35 AM',
      customer: 'Chidi O. (Hostel Drop)',
      phone: '0814 220 9183',
      landmark: 'Greenland Lodge',
      zone: 'Hilltop',
      gateNote: 'Hilltop Gate / Greenland Tarred Road',
      schedule: 'Deliver Now (25–35 mins)',
      hostelDrop: true,
      poolTitle: 'Hilltop Greenland Pool',
      paymentType: 'LionWallet Instant Pay',
      deliveryPin: '6184',
      riderPayout: 550,
      items: [
        { name: 'Smoky UNN Jollof & Fried Chicken', qty: 1, price: 2500, emoji: '🍛', optionsLabel: '🌶️ Nsukka Hot' },
        { name: 'Hot VTE Jumbo Sliced Bread', qty: 1, price: 1500, emoji: '🍞', optionsLabel: 'Fresh Loaf' }
      ],
      note: 'Greenland Lodge downstairs balcony',
      subtotal: 4000,
      deliveryFee: 150,
      discount: 0,
      total: 4150,
      step: 2, // 0: Order Confirmed, 1: Kitchen Packing / Runner Sourcing, 2: Rider At Campus Gate, 3: Arrived at Lodge! (Completed)
      rider: {
        name: 'Obinna ("Lion Express #04")',
        bike: 'Red Bajaj Boxer • ENU-419-NSK',
        phone: '0806 112 9940',
        rating: 4.95
      }
    }
  ]);

  // --- VENDOR PORTAL STATE ---
  const [selectedVendorId, setSelectedVendorId] = useState('nwanyi-okpa');
  const [newMenuForm, setNewMenuForm] = useState({
    name: '',
    price: '',
    description: '',
    emoji: '🍲'
  });

  // --- RIDER HUB STATE ---
  const [riderEarningsToday, setRiderEarningsToday] = usePersistentState('riderEarnings', 9450);
  const [riderCompletedTrips, setRiderCompletedTrips] = usePersistentState('riderTrips', 14);
  const [pinInputs, setPinInputs] = useState({}); // { [orderId]: '1234' }

  // --- TOAST FEEDBACK ---
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3400);
    return () => clearTimeout(t);
  }, [toast]);

  // --- v2.1: ESCAPE KEY CLOSES THE TOP-MOST MODAL / DRAWER ---
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (customizingTarget) return setCustomizingTarget(null);
      if (activeEscrowItem) return setActiveEscrowItem(null);
      if (isListDeclutterOpen) return setIsListDeclutterOpen(false);
      if (isPoolDrawerOpen) return setIsPoolDrawerOpen(false);
      if (isWalletModalOpen) return setIsWalletModalOpen(false);
      if (isLocationModalOpen) return setIsLocationModalOpen(false);
      if (isCartOpen) return setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    customizingTarget,
    activeEscrowItem,
    isListDeclutterOpen,
    isPoolDrawerOpen,
    isWalletModalOpen,
    isLocationModalOpen,
    isCartOpen
  ]);

  // --- COUNTDOWN TICKER FOR ALL LIVE LODGE POOLS ---
  useEffect(() => {
    const interval = setInterval(() => {
      setLodgePools((prev) =>
        prev.map((p) => ({
          ...p,
          secondsLeft: p.secondsLeft > 10 ? p.secondsLeft - 1 : 720
        }))
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTimer = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Active Pool Lookup
  const currentJoinedPool = useMemo(() => {
    return lodgePools.find((p) => p.id === joinedPoolId) || lodgePools[0];
  }, [lodgePools, joinedPoolId]);

  // Toggle Favorite Eatery
  const toggleFavoriteEatery = (eateryId, e) => {
    if (e) e.stopPropagation();
    const exists = favoriteEateryIds.includes(eateryId);
    setFavoriteEateryIds((prev) =>
      prev.includes(eateryId) ? prev.filter((id) => id !== eateryId) : [...prev, eateryId]
    );
    showToast(exists ? 'Removed from favorite spots' : 'Saved to your favorite Nsukka spots!');
  };

  // Filtered Eateries
  const filteredEateries = useMemo(() => {
    return eateries.filter((eatery) => {
      if (selectedCategory !== 'all' && eatery.category !== selectedCategory) return false;
      if (filterFavorites && !favoriteEateryIds.includes(eatery.id)) return false;
      if (filterHotOnly && !eatery.menu.some((m) => m.status === 'Hot Now')) return false;
      if (filterBudget && !eatery.menu.some((m) => m.price <= 2500 && m.status !== 'Sold Out')) {
        return false;
      }
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      const inEatery =
        eatery.name.toLowerCase().includes(q) ||
        eatery.description.toLowerCase().includes(q) ||
        eatery.location.toLowerCase().includes(q);
      const inMenu = eatery.menu.some(
        (m) => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q)
      );
      return inEatery || inMenu;
    });
  }, [
    eateries,
    selectedCategory,
    filterFavorites,
    favoriteEateryIds,
    filterHotOnly,
    filterBudget,
    searchQuery
  ]);

  const selectedEatery = useMemo(
    () => eateries.find((e) => e.id === selectedEateryId) || null,
    [eateries, selectedEateryId]
  );

  // --- MEAL CUSTOMIZATION WORKFLOW ---
  const openCustomizeModal = (eatery, item) => {
    if (item.status === 'Sold Out') {
      showToast(`${item.name} is currently Sold Out!`, 'error');
      return;
    }
    setCustomizingTarget({ eatery, item });
    setCustomPepper('Nsukka Hot');
    setCustomAddons([]);
    setCustomItemNote('');
    setCustomQty(1);
  };

  const toggleCustomAddon = (addonId) => {
    setCustomAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const confirmCustomizedAddToCart = () => {
    if (!customizingTarget) return;
    const { eatery, item } = customizingTarget;
    const selectedAddonObjs = MEAL_ADDONS.filter((a) => customAddons.includes(a.id));
    const addonsTotal = selectedAddonObjs.reduce((sum, a) => sum + a.price, 0);
    const unitPrice = item.price + addonsTotal;

    const labelParts = [`🌶️ ${customPepper}`];
    if (selectedAddonObjs.length > 0) {
      labelParts.push(...selectedAddonObjs.map((a) => `+ ${a.name.split(' (')[0]}`));
    }
    if (customItemNote.trim()) {
      labelParts.push(`"${customItemNote.trim()}"`);
    }
    const optionsLabel = labelParts.join(' • ');
    const cartKey = `${item.id}-${customPepper}-${[...customAddons].sort().join('_')}-${customItemNote.trim()}`;

    setCart((prev) => {
      const existing = prev.find((c) => c.cartKey === cartKey);
      if (existing) {
        return prev.map((c) => (c.cartKey === cartKey ? { ...c, qty: c.qty + customQty } : c));
      }
      return [
        ...prev,
        {
          cartKey,
          itemId: item.id,
          eateryId: eatery.id,
          eateryName: eatery.name,
          name: item.name,
          price: unitPrice,
          qty: customQty,
          emoji: item.emoji,
          optionsLabel
        }
      ];
    });

    setCustomizingTarget(null);
    showToast(`Added ${customQty}x ${item.name} to basket!`);
  };

  // Direct Add for Ogige Market Runner Items
  const addOgigeRunnerItemToCart = (item) => {
    const cartKey = `ogige-${item.id}-${ogigeBatchWindow}`;
    setCart((prev) => {
      const exists = prev.find((c) => c.cartKey === cartKey);
      if (exists) {
        return prev.map((c) => (c.cartKey === cartKey ? { ...c, qty: c.qty + 1 } : c));
      }
      return [
        ...prev,
        {
          cartKey,
          itemId: item.id,
          eateryId: 'ogige-direct',
          eateryName: 'OgigeDirect Market Runner',
          name: item.name,
          price: item.price,
          qty: 1,
          emoji: item.emoji,
          optionsLabel: `📦 ${item.unit} • ${ogigeBatchWindow}`
        }
      ];
    });
    showToast(`${item.name} added for ${ogigeBatchWindow.split(' (')[0]}!`);
  };

  const updateCartQty = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.cartKey === cartKey ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  // --- CART TOTALS & REWARD CALCULATIONS ---
  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.qty, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((sum, i) => sum + i.price * i.qty, 0), [cart]);
  const standardDeliveryFee = cart.length > 0 ? 600 : 0;
  const pooledFee = currentJoinedPool ? currentJoinedPool.fee : 150;
  const rawDeliveryFee = cart.length > 0 ? (hostelDropActive ? pooledFee : 600) : 0;

  const rewardDiscount = useMemo(() => {
    if (cart.length === 0 || !activeReward) return 0;
    if (activeReward.type === 'free_delivery') return rawDeliveryFee;
    if (activeReward.type === 'vte_voucher') return Math.min(1500, cartSubtotal);
    return 0;
  }, [cart.length, activeReward, rawDeliveryFee, cartSubtotal]);

  const activeDeliveryFee =
    activeReward?.type === 'free_delivery' ? 0 : rawDeliveryFee;
  const hostelDropSavings =
    cart.length > 0 && hostelDropActive ? standardDeliveryFee - pooledFee : 0;
  const cartTotal = Math.max(0, cartSubtotal + rawDeliveryFee - rewardDiscount);

  // --- LIONWALLET TOP-UP & REWARDS REDEMPTION ---
  const handleTopUpWallet = (amount, provider) => {
    setWalletBalance((prev) => prev + amount);
    setWalletHistory((prev) => [
      {
        id: `tx-${Date.now()}`,
        title: `${provider} Instant Top-Up`,
        amount: `+${formatNaira(amount)}`,
        time: 'Just now',
        positive: true
      },
      ...prev
    ]);
    showToast(`LionWallet topped up with ${formatNaira(amount)} via ${provider}!`);
  };

  const handleRedeemPoints = (cost, rewardObj) => {
    if (lionPoints < cost) {
      showToast(`You need ${cost} LionPoints to redeem this reward.`, 'error');
      return;
    }
    if (activeReward?.type === rewardObj.type) {
      showToast('This reward voucher is already active on your cart!');
      return;
    }
    setLionPoints((prev) => prev - cost);
    setActiveReward(rewardObj);
    showToast(`Redeemed! "${rewardObj.label}" applied automatically to your next checkout.`);
  };

  // --- HOSTEL DROP POOL ACTIONS ---
  const handleJoinPool = (pool) => {
    const alreadyMember = pool.members.includes('You');
    const projectedJoined = alreadyMember ? pool.joined : Math.min(pool.capacity, pool.joined + 1);
    const projectedFee = alreadyMember
      ? pool.fee
      : projectedJoined >= 4 ? 150 : projectedJoined === 3 ? 175 : 200;
    setJoinedPoolId(pool.id);
    setHostelDropActive(true);
    setSelectedZone(pool.zone);
    setSelectedLandmark(pool.landmark);
    setLodgePools((prev) =>
      prev.map((p) => {
        if (p.id !== pool.id) return p;
        const alreadyIn = p.members.includes('You');
        if (alreadyIn) return p;
        const newJoined = Math.min(p.capacity, p.joined + 1);
        const newFee = newJoined >= 4 ? 150 : newJoined === 3 ? 175 : 200;
        return {
          ...p,
          joined: newJoined,
          fee: newFee,
          members: [...p.members, 'You']
        };
      })
    );
    showToast(`Joined ${pool.title}! Delivery fee is now ${formatNaira(projectedFee)}.`);
  };

  const handleStartNewPool = () => {
    const newId = `pool-${Date.now()}`;
    const newPool = {
      id: newId,
      title: `${selectedLandmark} Express Pool`,
      zone: selectedZone,
      landmark: selectedLandmark,
      joined: 1,
      capacity: 4,
      fee: 250,
      secondsLeft: 900,
      members: ['You']
    };
    setLodgePools((prev) => [newPool, ...prev]);
    setJoinedPoolId(newId);
    setHostelDropActive(true);
    showToast(`Started new Hostel Drop pool for ${selectedLandmark}! Share invite link.`);
  };

  // --- COPY HELPER ---
  const handleCopy = async (text, label) => {
    const ok = await copyToClipboard(text);
    if (!ok) {
      showToast(`Couldn't copy ${label} — long-press to copy it manually.`, 'error');
      return;
    }
    setCopiedText(label);
    showToast(`${label} copied to clipboard!`);
    setTimeout(() => setCopiedText(''), 2500);
  };

  // --- v2.1: OPEN ORDER SUMMARY DIRECTLY IN WHATSAPP ---
  const openInWhatsApp = (text) => {
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  // --- v2.1: RESET SAVED DEMO DATA ---
  const handleResetDemoData = () => {
    if (!window.confirm('Reset wallet, basket, orders and listings to the original demo data?')) return;
    clearPersistedState();
    window.location.reload();
  };

  // --- CHECKOUT & ORDER CREATION WITH 4-DIGIT DELIVERY PIN ---
  const virtualAccountNumber = '8054920174';
  const giftShareLink = `https://chopnsukka.ng/gift/LB-${cartTotal}?for=${encodeURIComponent(
    customerName || 'UNN Lion'
  )}&lodge=${encodeURIComponent(selectedLandmark)}`;

  const whatsappMessagePreview = useMemo(() => {
    return [
      `🦁 *CHOPNSUKKA • LIONBITES v2.0 ORDER*`,
      `📍 *Drop Landmark:* ${selectedLandmark} (${selectedZone})`,
      `⏰ *Schedule:* ${
        deliverySchedule === 'now' ? 'Deliver Now (25–35 mins)' : `Pre-Order (${deliverySchedule})`
      }`,
      `👥 *Hostel Drop:* ${
        hostelDropActive ? `${currentJoinedPool?.title} (${formatNaira(activeDeliveryFee)})` : 'Solo Express (₦600)'
      }`,
      `--------------------------`,
      ...cart.map(
        (c) =>
          `• ${c.qty}x ${c.name} — ${formatNaira(c.price * c.qty)}${
            c.optionsLabel ? `\n   _${c.optionsLabel}_` : ''
          }`
      ),
      `--------------------------`,
      activeReward ? `🎁 *Reward Applied:* ${activeReward.label} (-${formatNaira(rewardDiscount)})` : null,
      spiceNote ? `📝 *Gate Note:* ${spiceNote}` : null,
      `💰 *Total Payable:* ${formatNaira(cartTotal)}`,
      `👤 *Receiver:* ${customerName} (${customerPhone})`
    ]
      .filter(Boolean)
      .join('\n');
  }, [
    selectedLandmark,
    selectedZone,
    deliverySchedule,
    hostelDropActive,
    currentJoinedPool,
    activeDeliveryFee,
    cart,
    activeReward,
    rewardDiscount,
    spiceNote,
    cartTotal,
    customerName,
    customerPhone
  ]);

  const handlePlaceOrder = (methodLabel) => {
    if (cart.length === 0) return;

    if (paymentMethod === 'wallet') {
      if (walletBalance < cartTotal) {
        showToast(
          `Insufficient LionWallet balance (${formatNaira(walletBalance)}). Top up or pick OPay Transfer!`,
          'error'
        );
        setIsWalletModalOpen(true);
        return;
      }
    }

    setIsVerifyingPayment(true);
    setTimeout(() => {
      if (paymentMethod === 'wallet') {
        setWalletBalance((prev) => prev - cartTotal);
        setLionPoints((prev) => prev + 50);
        setWalletHistory((prev) => [
          {
            id: `tx-${Date.now()}`,
            title: `ChopNsukka Order (${cartCount} items)`,
            amount: `-${formatNaira(cartTotal)}`,
            time: 'Just now',
            positive: false
          },
          ...prev
        ]);
      } else {
        setLionPoints((prev) => prev + 25);
      }

      const pin = String(Math.floor(1000 + Math.random() * 9000));
      const newOrderId = `LB-${Math.floor(1000 + Math.random() * 9000)}`;
      const zoneObj = NSUKKA_ZONES.find((z) => z.zone === selectedZone) || NSUKKA_ZONES[0];

      const newOrder = {
        id: newOrderId,
        createdAt: 'Just now',
        customer: customerName || 'UNN Lion',
        phone: customerPhone || '0803 000 0000',
        landmark: selectedLandmark,
        zone: selectedZone,
        gateNote: zoneObj.gateNote,
        schedule:
          deliverySchedule === 'now'
            ? 'Deliver Now (25–35 mins)'
            : `Scheduled Drop (${deliverySchedule})`,
        hostelDrop: hostelDropActive,
        poolTitle: hostelDropActive ? currentJoinedPool?.title : null,
        paymentType: methodLabel,
        deliveryPin: pin,
        riderPayout: hostelDropActive ? 650 : 500,
        items: cart.map((c) => ({
          name: c.name,
          qty: c.qty,
          price: c.price,
          emoji: c.emoji,
          optionsLabel: c.optionsLabel
        })),
        note: spiceNote,
        subtotal: cartSubtotal,
        deliveryFee: activeDeliveryFee,
        discount: rewardDiscount,
        total: cartTotal,
        step: 0,
        rider: {
          name: 'Chukwuma ("UNN Shuttle Bike #11")',
          bike: 'TVS HLX 125 • NSK-802-UNN',
          phone: '0813 778 4512',
          rating: 4.96
        }
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      setActiveReward(null);
      setIsVerifyingPayment(false);
      setIsCartOpen(false);
      setActiveTab('orders');
      showToast(
        paymentMethod === 'wallet'
          ? `Order ${newOrderId} paid! +50 LionPoints earned. Delivery PIN: ${pin}`
          : `Order ${newOrderId} confirmed! Share PIN ${pin} with rider at lodge gate.`
      );
    }, 800);
  };

  // --- ESCROW WORKFLOW (OGIGEDIRECT DECLUTTER) ---
  const handleHoldInEscrow = (item, payViaWallet) => {
    if (payViaWallet && walletBalance < item.price) {
      showToast('Wallet balance lower than item price—using Monnify Escrow Bank Transfer!', 'error');
    }
    if (payViaWallet && walletBalance >= item.price) {
      setWalletBalance((prev) => prev - item.price);
      setWalletHistory((prev) => [
        {
          id: `tx-${Date.now()}`,
          title: `LionEscrow Hold: ${item.title}`,
          amount: `-${formatNaira(item.price)}`,
          time: 'Just now',
          positive: false
        },
        ...prev
      ]);
    }
    setDeclutterItems((prev) =>
      prev.map((d) => (d.id === item.id ? { ...d, status: 'In Escrow' } : d))
    );
    setActiveEscrowItem((prev) => (prev ? { ...prev, status: 'In Escrow' } : null));
    showToast(
      `${formatNaira(item.price)} locked safely in LionEscrow! Meet at ${item.lodge} to inspect.`
    );
  };

  const handleReleaseEscrowFunds = (item) => {
    setDeclutterItems((prev) =>
      prev.map((d) => (d.id === item.id ? { ...d, status: 'Released' } : d))
    );
    setActiveEscrowItem(null);
    setLionPoints((prev) => prev + 100);
    showToast(`Inspection confirmed! Funds released to seller & +100 LionPoints awarded.`);
  };

  const handleCreateDeclutterListing = (e) => {
    e.preventDefault();
    if (!newDeclutterForm.title.trim() || !newDeclutterForm.price) {
      showToast('Please enter item title and price in Naira.', 'error');
      return;
    }
    const created = {
      id: `dec-${Date.now()}`,
      title: newDeclutterForm.title.trim(),
      seller: newDeclutterForm.seller.trim() || 'UNN Finalist',
      verified: true,
      lodge: newDeclutterForm.lodge,
      condition: newDeclutterForm.condition,
      price: Number(newDeclutterForm.price),
      emoji: newDeclutterForm.emoji || '📦',
      status: 'Available',
      escrowPin: String(Math.floor(1000 + Math.random() * 9000)),
      description:
        newDeclutterForm.description.trim() ||
        'Clean student-owned lodge item available for physical inspection before escrow release.'
    };
    setDeclutterItems((prev) => [created, ...prev]);
    setIsListDeclutterOpen(false);
    setNewDeclutterForm({
      title: '',
      price: '',
      lodge: 'Greenland Lodge, Hilltop',
      condition: 'Clean & Working Perfectly',
      seller: 'Final Year Lion (400L)',
      emoji: '📦',
      description: ''
    });
    showToast(`"${created.title}" listed with LionEscrow protection!`);
  };

  // --- VENDOR PORTAL HANDLERS ---
  const toggleMenuItemStatus = (eateryId, itemId) => {
    const target = eateries.find((e) => e.id === eateryId)?.menu.find((m) => m.id === itemId);
    if (target) {
      const upcoming = target.status === 'Sold Out' ? 'Hot Now' : 'Sold Out';
      showToast(
        `${target.name} is now "${upcoming}" on live storefront!`,
        upcoming === 'Sold Out' ? 'error' : 'success'
      );
    }
    setEateries((prev) =>
      prev.map((eatery) => {
        if (eatery.id !== eateryId) return eatery;
        return {
          ...eatery,
          menu: eatery.menu.map((item) => {
            if (item.id !== itemId) return item;
            const nextStatus = item.status === 'Sold Out' ? 'Hot Now' : 'Sold Out';
            return { ...item, status: nextStatus };
          })
        };
      })
    );
  };

  const handleAddVendorDailySpecial = (e) => {
    e.preventDefault();
    if (!newMenuForm.name.trim() || !newMenuForm.price) {
      showToast('Enter dish name and price to publish special.', 'error');
      return;
    }
    const newDish = {
      id: `special-${Date.now()}`,
      name: newMenuForm.name.trim(),
      description:
        newMenuForm.description.trim() || 'Freshly prepared Nsukka kitchen daily special!',
      price: Number(newMenuForm.price),
      status: 'Hot Now',
      emoji: newMenuForm.emoji || '🍲',
      popular: true
    };
    setEateries((prev) =>
      prev.map((eat) =>
        eat.id === selectedVendorId ? { ...eat, menu: [newDish, ...eat.menu] } : eat
      )
    );
    setNewMenuForm({ name: '', price: '', description: '', emoji: '🍲' });
    showToast(`Published "${newDish.name}" live to Eateries tab!`);
  };

  const advanceOrderStep = (orderId) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order || order.step >= 3) return;
    const nextStep = order.step + 1;
    if (nextStep === 3) {
      setRiderEarningsToday((e) => e + order.riderPayout);
      setRiderCompletedTrips((t) => t + 1);
    }
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, step: nextStep } : o)));
  };

  // --- RIDER HUB PIN VERIFICATION ---
  const handleVerifyDeliveryPin = (order) => {
    const entered = (pinInputs[order.id] || '').trim();
    if (entered !== order.deliveryPin) {
      showToast('Incorrect PIN! Ask the customer for their 4-digit Delivery PIN.', 'error');
      return;
    }
    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, step: 3 } : o))
    );
    setRiderEarningsToday((prev) => prev + order.riderPayout);
    setRiderCompletedTrips((prev) => prev + 1);
    setPinInputs((prev) => ({ ...prev, [order.id]: '' }));
    showToast(
      `PIN ${order.deliveryPin} Verified! Delivery completed & +${formatNaira(order.riderPayout)} added to Rider Earnings.`
    );
  };

  const activeVendor = useMemo(
    () => eateries.find((e) => e.id === selectedVendorId) || eateries[0],
    [eateries, selectedVendorId]
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-24 md:pb-12 font-sans selection:bg-[#065F46] selection:text-white">
      {/* FLOATING TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed top-4 right-4 left-4 sm:left-auto z-50 flex justify-center sm:justify-end pointer-events-none">
          <div
            className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-2xl border text-xs sm:text-sm font-bold transition-all duration-300 max-w-md ${
              toast.type === 'error'
                ? 'bg-red-950 text-amber-100 border-red-700'
                : 'bg-[#065F46] text-white border-emerald-400/50'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            ) : (
              <Sparkles className="w-4 h-4 text-[#FBBF24] shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TOP HEADER BAR (UNN EMERALD #065F46 & LION GOLD #F59E0B)  */}
      {/* ========================================================= */}
      <header className="sticky top-0 z-30 bg-[#065F46] text-white shadow-lg border-b border-emerald-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
            {/* Brand Logo */}
            <button
              onClick={() => {
                setActiveTab('eateries');
                setSelectedEateryId(null);
              }}
              className="flex items-center gap-2.5 text-left group focus:outline-none shrink-0"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform ring-2 ring-amber-300/40">
                <span className="text-xl sm:text-2xl" role="img" aria-label="Lion">
                  🦁
                </span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-base sm:text-xl tracking-tight text-white">
                    ChopNsukka
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F59E0B] text-slate-950 shadow-sm">
                    LionBites v2.1
                  </span>
                </div>
                <p className="text-[10px] sm:text-xs text-emerald-100/90 font-medium hidden xs:block">
                  UNN & Nsukka Super-App
                </p>
              </div>
            </button>

            {/* Landmark & Lodge Selector Pill */}
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center gap-1.5 sm:gap-2 bg-emerald-950/60 hover:bg-emerald-950/85 border border-emerald-500/40 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl transition-all max-w-[165px] sm:max-w-xs"
            >
              <MapPin className="w-4 h-4 text-[#FBBF24] shrink-0" />
              <div className="text-left overflow-hidden">
                <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#FBBF24] font-extrabold leading-none truncate">
                  {selectedZone}
                </div>
                <div className="text-xs font-bold text-white truncate mt-0.5">
                  {selectedLandmark}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-emerald-200 shrink-0" />
            </button>

            {/* Right Controls: LionWallet Pill + Cart Button */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {/* LionWallet & LionPoints Pill */}
              <button
                onClick={() => setIsWalletModalOpen(true)}
                className="flex items-center gap-2 bg-emerald-950/65 hover:bg-emerald-950 border border-amber-400/40 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl transition-all"
                title="Open LionWallet & LionPoints Rewards"
              >
                <Wallet className="w-4 h-4 text-[#FBBF24] shrink-0" />
                <div className="text-left">
                  <div className="text-xs font-black text-white leading-none">
                    {formatNaira(walletBalance)}
                  </div>
                  <div className="text-[10px] font-extrabold text-[#FBBF24] leading-none mt-0.5 flex items-center gap-0.5">
                    <span>★ {lionPoints} pts</span>
                  </div>
                </div>
              </button>

              {/* Header Cart Trigger */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black px-3 py-2 sm:px-4 sm:py-2.5 rounded-2xl shadow-md transition-all"
              >
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden lg:inline text-xs sm:text-sm">{formatNaira(cartTotal)}</span>
                {cartCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[11px] font-black bg-[#065F46] text-white rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* DESKTOP 5-TAB NAVIGATION BAR */}
          <nav className="hidden md:flex items-center gap-1.5 pb-2.5 pt-1 overflow-x-auto">
            {[
              { id: 'eateries', label: 'Eateries', icon: UtensilsCrossed, badge: '8 Spots' },
              { id: 'ogige', label: 'OgigeDirect & Escrow', icon: ShoppingBasket, badge: 'NEW' },
              {
                id: 'orders',
                label: 'Live Tracker & PIN',
                icon: Navigation,
                badge: orders.filter((o) => o.step < 3).length || null
              },
              { id: 'vendor', label: 'Vendor Portal', icon: Store, badge: null },
              {
                id: 'rider',
                label: 'Rider Hub',
                icon: Bike,
                badge: orders.filter((o) => o.step < 3).length || null
              }
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (tab.id === 'eateries') setSelectedEateryId(null);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-2 ${
                    active
                      ? 'bg-[#F59E0B] text-slate-950 shadow-sm'
                      : 'text-emerald-100 hover:bg-emerald-800/60 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                        active
                          ? 'bg-slate-950 text-[#FBBF24]'
                          : 'bg-emerald-950/80 text-[#FBBF24]'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* ========================================================= */}
      {/* TAB 1: EATERIES (CHOPNSUKKA FOOD AGGREGATOR v2.0)         */}
      {/* ========================================================= */}
      {activeTab === 'eateries' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 space-y-6">
          {/* HOSTEL DROP GROUP ORDERING BANNER + LIVE LODGE POOL DRAWER TRIGGER */}
          <section
            className={`rounded-3xl p-4 sm:p-6 transition-all border shadow-sm relative overflow-hidden ${
              hostelDropActive
                ? 'bg-gradient-to-r from-[#065F46] via-[#047857] to-emerald-800 text-white border-emerald-600'
                : 'bg-white text-slate-800 border-slate-200'
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full ${
                      hostelDropActive
                        ? 'bg-[#F59E0B] text-slate-950'
                        : 'bg-emerald-100 text-[#065F46]'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" />
                    Hostel Drop • Live Lodge Pool
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                      hostelDropActive
                        ? 'bg-emerald-950/60 text-[#FBBF24] border border-amber-400/30'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    {currentJoinedPool.title} • {currentJoinedPool.joined}/{currentJoinedPool.capacity} joined • Closes in{' '}
                    {formatTimer(currentJoinedPool.secondsLeft)}
                  </span>
                </div>

                <h2 className="text-lg sm:text-2xl font-black tracking-tight">
                  {hostelDropActive ? (
                    <>
                      Splitting shuttle/bike fee to{' '}
                      <span className="underline decoration-[#FBBF24] decoration-2 underline-offset-4">
                        {selectedLandmark}
                      </span>
                      ! Pay <span className="text-[#FBBF24]">{formatNaira(pooledFee)}</span> instead of ₦600.
                    </>
                  ) : (
                    <>
                      Pool delivery with neighbors in {selectedZone} & slash bike fee from{' '}
                      <span className="line-through text-slate-400">₦600</span> to{' '}
                      <span className="text-[#047857]">₦150–₦250</span>!
                    </>
                  )}
                </h2>

                <p
                  className={`text-xs sm:text-sm font-medium ${
                    hostelDropActive ? 'text-emerald-100' : 'text-slate-600'
                  }`}
                >
                  Active lodge members: <strong>{currentJoinedPool.members.join(', ')}</strong>
                </p>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                <button
                  onClick={() => setIsPoolDrawerOpen(true)}
                  className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-extrabold text-xs sm:text-sm border transition-all ${
                    hostelDropActive
                      ? 'bg-emerald-950/60 hover:bg-emerald-950 text-white border-emerald-400/40'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-300'
                  }`}
                >
                  <Users className="w-4 h-4 text-[#FBBF24]" />
                  View Live Lodge Pools ({lodgePools.length})
                </button>

                <button
                  onClick={() => {
                    const next = !hostelDropActive;
                    setHostelDropActive(next);
                    showToast(
                      next
                        ? `Hostel Drop ON! Paying ${formatNaira(pooledFee)} split fee.`
                        : 'Switched to Solo Express Delivery (₦600).'
                    );
                  }}
                  className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm shadow-md transition-all ${
                    hostelDropActive
                      ? 'bg-[#F59E0B] hover:bg-[#FBBF24] text-slate-950'
                      : 'bg-[#065F46] hover:bg-[#047857] text-white'
                  }`}
                >
                  {hostelDropActive ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Pool ON ({formatNaira(pooledFee)})
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 text-[#FBBF24]" />
                      Enable Hostel Drop
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* MORNING OKPA & VTE BREAD PRE-ORDER BAR */}
          <section className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <CalendarClock className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-black text-slate-900">
                    Morning Okpa & Hot VTE Bread Drop Scheduler
                  </h3>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                    8AM Lecture Lifesaver
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Lock in steaming Okpa Nsukka or jumbo VTE bread before campus rush sells out.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:flex items-center gap-2">
              {PREORDER_SLOTS.map((slot) => {
                const active = deliverySchedule === slot.id;
                return (
                  <button
                    key={slot.id}
                    onClick={() => {
                      setDeliverySchedule(slot.id);
                      showToast(`Delivery timing set to: ${slot.label}`);
                    }}
                    className={`px-3 py-2 rounded-xl text-left border transition-all ${
                      active
                        ? 'bg-[#065F46] text-white border-[#065F46] shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    <div className="text-xs font-extrabold flex items-center gap-1">
                      <span>{slot.icon}</span>
                      <span>{slot.label}</span>
                    </div>
                    <div className={`text-[10px] ${active ? 'text-emerald-200' : 'text-slate-500'}`}>
                      {slot.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* SEARCH, CATEGORY PILLS & STUDENT QUICK FILTERS */}
          {!selectedEatery && (
            <section className="space-y-3.5">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Okpa with Goat Meat, VTE Bread, Chitis Jollof, Abacha, Suya..."
                    className="w-full pl-12 pr-10 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-medium placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#065F46]"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-slate-100 text-slate-500"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Quick Filter Toggles */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
                  <button
                    onClick={() => setFilterBudget(!filterBudget)}
                    className={`shrink-0 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold border flex items-center gap-1.5 transition-all ${
                      filterBudget
                        ? 'bg-amber-100 border-[#F59E0B] text-amber-950 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Tag className="w-3.5 h-3.5 text-[#F59E0B]" />
                    Student Budget (≤ ₦2,500)
                  </button>
                  <button
                    onClick={() => setFilterHotOnly(!filterHotOnly)}
                    className={`shrink-0 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold border flex items-center gap-1.5 transition-all ${
                      filterHotOnly
                        ? 'bg-orange-100 border-orange-500 text-orange-950 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5 text-orange-500" />
                    Hot Now Only
                  </button>
                  <button
                    onClick={() => setFilterFavorites(!filterFavorites)}
                    className={`shrink-0 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold border flex items-center gap-1.5 transition-all ${
                      filterFavorites
                        ? 'bg-rose-100 border-rose-400 text-rose-900 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        filterFavorites ? 'fill-rose-500 text-rose-500' : 'text-rose-500'
                      }`}
                    />
                    Favorites ({favoriteEateryIds.length})
                  </button>
                </div>
              </div>

              {/* Category Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold border transition-all ${
                        active
                          ? 'bg-[#065F46] text-white border-[#065F46] shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-600/50'
                      }`}
                    >
                      <span>{cat.emoji}</span>
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* SINGLE EATERY FULL MENU VIEW OR 8-EATERY GRID */}
          {selectedEatery ? (
            <section className="space-y-5">
              <button
                onClick={() => setSelectedEateryId(null)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#065F46] hover:text-emerald-950 bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to All 8 Nsukka Eateries
              </button>

              <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
                <div
                  className={`h-44 sm:h-52 bg-gradient-to-r ${selectedEatery.gradient} relative flex items-end p-5 sm:p-7`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                  <div className="relative z-10 text-white w-full flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-[#F59E0B] text-slate-950">
                          {selectedEatery.tag}
                        </span>
                        {selectedEatery.supportsPreOrder && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/30 border border-emerald-300/40 text-emerald-100">
                            🌅 Morning Pre-Order Ready
                          </span>
                        )}
                      </div>
                      <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2">
                        <span>{selectedEatery.emoji}</span>
                        <span>{selectedEatery.name}</span>
                      </h1>
                      <p className="text-xs sm:text-sm text-slate-200 flex items-center gap-1.5 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-[#FBBF24]" />
                        {selectedEatery.location}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/15 text-xs font-bold">
                      <span className="flex items-center gap-1 text-[#FBBF24]">
                        <Star className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]" />
                        {selectedEatery.rating} ({selectedEatery.reviews})
                      </span>
                      <span className="text-slate-400">•</span>
                      <span>{selectedEatery.prepTime}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-emerald-300">
                        {hostelDropActive ? `${formatNaira(pooledFee)} Pool` : '₦600 Solo'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 bg-slate-50/70 border-b border-slate-100 flex items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-slate-600 max-w-3xl">
                    {selectedEatery.description}
                  </p>
                  <button
                    onClick={(e) => toggleFavoriteEatery(selectedEatery.id, e)}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-extrabold flex items-center gap-1.5 shrink-0"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        favoriteEateryIds.includes(selectedEatery.id)
                          ? 'fill-rose-500 text-rose-500'
                          : 'text-slate-400'
                      }`}
                    />
                    {favoriteEateryIds.includes(selectedEatery.id) ? 'Saved' : 'Save Spot'}
                  </button>
                </div>

                {/* Dish Cards with Customize Modal Trigger */}
                <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedEatery.menu.map((item) => {
                    const isSoldOut = item.status === 'Sold Out';
                    return (
                      <div
                        key={item.id}
                        className={`flex flex-col justify-between p-4 rounded-2xl border transition-all ${
                          isSoldOut
                            ? 'bg-slate-100/80 border-slate-200 opacity-65'
                            : 'bg-white border-slate-200 hover:border-[#047857] hover:shadow-md'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {item.status === 'Hot Now' && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-orange-100 text-orange-800">
                                  <Flame className="w-3 h-3 fill-orange-500 text-orange-600" />
                                  Hot Now
                                </span>
                              )}
                              {item.status === 'Fresh Batch' && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-100 text-[#065F46]">
                                  <Sparkles className="w-3 h-3 text-[#047857]" />
                                  Fresh Batch
                                </span>
                              )}
                              {isSoldOut && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-slate-300 text-slate-700">
                                  Sold Out
                                </span>
                              )}
                              {item.price <= 2500 && !isSoldOut && (
                                <span className="text-[10px] font-extrabold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                                  Student Budget
                                </span>
                              )}
                            </div>
                            <h3 className="font-black text-slate-900 text-base">{item.name}</h3>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              {item.description}
                            </p>
                          </div>

                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-50 to-amber-50 border border-slate-200/80 flex items-center justify-center text-3xl shrink-0">
                            {item.emoji}
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 mt-3 border-t border-slate-100">
                          <span className="text-base font-black text-[#065F46]">
                            {formatNaira(item.price)}
                          </span>

                          {isSoldOut ? (
                            <span className="text-xs font-bold text-slate-400 px-3 py-1.5 bg-slate-200/70 rounded-xl">
                              Sold Out (Check Vendor Tab)
                            </span>
                          ) : (
                            <button
                              onClick={() => openCustomizeModal(selectedEatery, item)}
                              className="inline-flex items-center gap-1.5 bg-[#065F46] hover:bg-[#047857] text-white text-xs font-extrabold px-4 py-2.5 rounded-xl shadow-sm transition-all"
                            >
                              <SlidersHorizontal className="w-3.5 h-3.5 text-[#FBBF24]" />
                              Customize & Add
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          ) : (
            /* 8 NSUKKA EATERIES GRID */
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg sm:text-xl font-black text-slate-900">
                  Authentic Nsukka & UNN Eateries ({filteredEateries.length})
                </h2>
                <span className="text-xs text-slate-500 font-semibold hidden sm:inline">
                  Synced live with Partner Kitchens • Tap "+" to pick Ose Nsukka pepper level
                </span>
              </div>

              {filteredEateries.length === 0 ? (
                <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 space-y-3">
                  <div className="text-4xl">🍲</div>
                  <h3 className="text-lg font-extrabold text-slate-800">
                    No eatery matched your active filters
                  </h3>
                  <p className="text-xs text-slate-500">
                    Reset filters to browse all 8 Nsukka spots from Total Roundabout to Akenzua Refectory.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      setFilterBudget(false);
                      setFilterHotOnly(false);
                      setFilterFavorites(false);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#065F46] text-white text-xs font-extrabold"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {filteredEateries.map((eatery) => {
                    const hotCount = eatery.menu.filter((m) => m.status !== 'Sold Out').length;
                    const isFav = favoriteEateryIds.includes(eatery.id);

                    return (
                      <div
                        key={eatery.id}
                        onClick={() => setSelectedEateryId(eatery.id)}
                        className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                      >
                        <div>
                          {/* Stylized Vibrant Cover Header (Zero Broken Images) */}
                          <div
                            className={`h-36 bg-gradient-to-br ${eatery.gradient} relative overflow-hidden p-4 flex flex-col justify-between`}
                          >
                            <div className="absolute -right-4 -top-4 text-7xl opacity-20 select-none pointer-events-none group-hover:scale-110 transition-transform">
                              {eatery.emoji}
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                            <div className="relative z-10 flex items-center justify-between gap-2">
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-[#F59E0B] text-slate-950 shadow">
                                {eatery.tag}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/50 text-white backdrop-blur-sm flex items-center gap-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                  {hotCount} hot
                                </span>
                                <button
                                  onClick={(e) => toggleFavoriteEatery(eatery.id, e)}
                                  className="w-7 h-7 rounded-full bg-black/40 hover:bg-black/65 flex items-center justify-center text-white"
                                  title="Save favorite"
                                >
                                  <Heart
                                    className={`w-3.5 h-3.5 ${
                                      isFav ? 'fill-rose-400 text-rose-400' : 'text-white'
                                    }`}
                                  />
                                </button>
                              </div>
                            </div>

                            <div className="relative z-10 flex items-end justify-between text-white gap-2">
                              <div className="min-w-0">
                                <h3 className="text-base font-black leading-tight truncate flex items-center gap-1.5">
                                  <span>{eatery.emoji}</span>
                                  <span className="truncate">{eatery.name}</span>
                                </h3>
                                <p className="text-[11px] text-slate-200 flex items-center gap-1 mt-0.5 truncate">
                                  <MapPin className="w-3 h-3 text-[#FBBF24] shrink-0" />
                                  <span className="truncate">{eatery.location}</span>
                                </p>
                              </div>
                              <div className="flex items-center gap-1 bg-white text-slate-900 px-2 py-0.5 rounded-lg text-xs font-black shadow shrink-0">
                                <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
                                {eatery.rating}
                              </div>
                            </div>
                          </div>

                          {/* Menu Quick Picks */}
                          <div className="p-3.5 space-y-2.5">
                            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                              {eatery.description}
                            </p>

                            <div className="space-y-1.5">
                              {eatery.menu.slice(0, 2).map((m) => (
                                <div
                                  key={m.id}
                                  onClick={(e) => e.stopPropagation()}
                                  className="flex items-center justify-between text-xs bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-100"
                                >
                                  <div className="flex items-center gap-1.5 truncate pr-2">
                                    <span>{m.emoji}</span>
                                    <span
                                      className={`font-bold truncate ${
                                        m.status === 'Sold Out'
                                          ? 'line-through text-slate-400'
                                          : 'text-slate-800'
                                      }`}
                                    >
                                      {m.name}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1.5 shrink-0">
                                    <span className="font-extrabold text-[#065F46]">
                                      {formatNaira(m.price)}
                                    </span>
                                    {m.status === 'Sold Out' ? (
                                      <span className="text-[10px] font-bold text-slate-400">
                                        Out
                                      </span>
                                    ) : (
                                      <button
                                        onClick={() => openCustomizeModal(eatery, m)}
                                        className="w-6 h-6 rounded-lg bg-[#065F46] hover:bg-[#047857] text-white flex items-center justify-center shadow-sm"
                                        title={`Customize ${m.name}`}
                                      >
                                        <Plus className="w-3.5 h-3.5" />
                                      </button>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="px-3.5 py-2.5 bg-slate-50/90 border-t border-slate-100 flex items-center justify-between text-[11px]">
                          <div className="flex items-center gap-2.5 font-bold text-slate-600">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-[#065F46]" />
                              {eatery.prepTime}
                            </span>
                            <span className="text-[#065F46] font-extrabold">
                              {hostelDropActive ? `${formatNaira(pooledFee)} Drop` : '₦600'}
                            </span>
                          </div>
                          <span className="font-black text-[#065F46] flex items-center gap-0.5">
                            Menu ({eatery.menu.length}) <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </main>
      )}

      {/* ========================================================= */}
      {/* TAB 2: OGIGEDIRECT (MARKET RUNNERS & CAMPUS DECLUTTER)    */}
      {/* ========================================================= */}
      {activeTab === 'ogige' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
          {/* OgigeDirect Hero */}
          <div className="bg-gradient-to-r from-[#065F46] via-[#047857] to-amber-700 text-white rounded-3xl p-5 sm:p-7 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#F59E0B] text-slate-950">
                <ShoppingBasket className="w-3.5 h-3.5" />
                OgigeDirect • Zero "Jambite Markup" Guarantee
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                Ogige Main Market Runners & UNN Campus Declutter
              </h1>
              <p className="text-xs sm:text-sm text-emerald-100">
                Shop raw Ogige foodstuff at transparent wholesale + 10% runner fee, or buy/sell
                verified graduating student appliances protected by <strong>LionEscrow</strong>.
              </p>
            </div>

            {/* Sub-Tab Switcher */}
            <div className="flex bg-emerald-950/70 p-1.5 rounded-2xl border border-emerald-400/30 self-start lg:self-auto shrink-0">
              <button
                onClick={() => setOgigeSubTab('runners')}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 ${
                  ogigeSubTab === 'runners'
                    ? 'bg-[#F59E0B] text-slate-950 shadow'
                    : 'text-emerald-100 hover:text-white'
                }`}
              >
                <span>🌶️</span>
                <span>Ogige Market Runners</span>
              </button>
              <button
                onClick={() => setOgigeSubTab('declutter')}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 ${
                  ogigeSubTab === 'declutter'
                    ? 'bg-[#F59E0B] text-slate-950 shadow'
                    : 'text-emerald-100 hover:text-white'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Campus Declutter (Escrow)</span>
              </button>
            </div>
          </div>

          {/* SUB-TAB A: OGIGE MARKET RUNNERS */}
          {ogigeSubTab === 'runners' && (
            <section className="space-y-5">
              {/* Batch Dispatch Window Selector */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-black text-slate-900">
                    Peace Park Hub Batch Dispatch Window
                  </h3>
                  <p className="text-xs text-slate-500">
                    3 stationed runners inside Ogige Main Market bulk-buy & dispatch via campus shuttle twice daily.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {[
                    '2:00 PM Batch (Peace Park Hub)',
                    '5:00 PM Batch (Peace Park Hub)'
                  ].map((win) => (
                    <button
                      key={win}
                      onClick={() => {
                        setOgigeBatchWindow(win);
                        showToast(`Selected ${win}`);
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                        ogigeBatchWindow === win
                          ? 'bg-[#065F46] text-white border-[#065F46]'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {win.split(' (')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Wholesale Runner Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {OGIGE_RUNNER_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-3xl shrink-0">
                          {item.emoji}
                        </div>
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-emerald-50 text-[#065F46] border border-emerald-200">
                          {item.category}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-black text-base text-slate-900">{item.name}</h3>
                        <p className="text-xs font-bold text-amber-700 mt-0.5">{item.unit}</p>
                        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* Transparent Price Breakdown Box */}
                      <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs space-y-1">
                        <div className="flex justify-between text-slate-600">
                          <span>Ogige Wholesale Stall Price:</span>
                          <span className="font-bold">{formatNaira(item.wholesalePrice)}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                          <span>Stationed Runner Fee (10%):</span>
                          <span className="font-bold text-[#047857]">
                            +{formatNaira(item.runnerFee)}
                          </span>
                        </div>
                        <div className="text-[10px] font-extrabold text-emerald-700 pt-1 border-t border-slate-200">
                          ✓ Verified Weight • No Jambite Markup!
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <div>
                        <div className="text-[10px] uppercase font-bold text-slate-400">
                          Total Price
                        </div>
                        <div className="text-lg font-black text-[#065F46]">
                          {formatNaira(item.price)}
                        </div>
                      </div>

                      <button
                        onClick={() => addOgigeRunnerItemToCart(item)}
                        className="px-4 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm"
                      >
                        <Plus className="w-4 h-4 text-[#FBBF24]" />
                        Add to Basket
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* SUB-TAB B: CAMPUS DECLUTTER (P2P LIONESCROW) */}
          {ogigeSubTab === 'declutter' && (
            <section className="space-y-5">
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start sm:items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F59E0B] text-slate-950 flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900">
                      How LionEscrow Protects UNN Buyers & Graduating Sellers
                    </h3>
                    <p className="text-xs text-slate-600">
                      Your money is held safely by ChopNsukka Escrow until you physically inspect the item at the seller’s lodge and release your 4-Digit Escrow Code.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsListDeclutterOpen(true)}
                  className="shrink-0 px-4 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs font-black flex items-center gap-1.5 shadow-sm self-start sm:self-auto"
                >
                  <PlusCircle className="w-4 h-4 text-[#FBBF24]" />
                  + List Declutter Item
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {declutterItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-3xl">
                            {item.emoji}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                                  item.status === 'Available'
                                    ? 'bg-emerald-100 text-[#065F46]'
                                    : item.status === 'In Escrow'
                                    ? 'bg-amber-100 text-amber-900'
                                    : 'bg-slate-200 text-slate-600'
                                }`}
                              >
                                {item.status === 'Available'
                                  ? 'Verified Available'
                                  : item.status === 'In Escrow'
                                  ? '🔒 Funds Held in Escrow'
                                  : '✓ Sold & Released'}
                              </span>
                              <span className="text-[11px] font-bold text-slate-500">
                                {item.condition}
                              </span>
                            </div>
                            <h3 className="font-black text-base sm:text-lg text-slate-900 mt-1">
                              {item.title}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>

                      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                        <span className="font-bold text-slate-800 flex items-center gap-1">
                          🎓 {item.seller}
                        </span>
                        <span className="text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#065F46]" />
                          {item.lodge}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                      <div>
                        <div className="text-[10px] uppercase font-bold text-slate-400">
                          Escrow Protected Price
                        </div>
                        <div className="text-xl font-black text-[#065F46]">
                          {formatNaira(item.price)}
                        </div>
                      </div>

                      {item.status === 'Available' && (
                        <button
                          onClick={() => setActiveEscrowItem(item)}
                          className="px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-sm"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          Buy with LionEscrow
                        </button>
                      )}

                      {item.status === 'In Escrow' && (
                        <button
                          onClick={() => setActiveEscrowItem(item)}
                          className="px-4 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs font-black flex items-center gap-1.5 shadow-sm"
                        >
                          <KeyRound className="w-4 h-4 text-[#FBBF24]" />
                          Inspect & Release PIN ({item.escrowPin})
                        </button>
                      )}

                      {item.status === 'Released' && (
                        <span className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-500 text-xs font-extrabold">
                          Completed ✓
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      )}

      {/* ========================================================= */}
      {/* TAB 3: LIVE ORDER TRACKER + 4-DIGIT DELIVERY PIN          */}
      {/* ========================================================= */}
      {activeTab === 'orders' && (
        <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-black text-slate-900">
                Live Nsukka Order Tracker & Delivery PIN
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                Give your unique 4-Digit Delivery PIN to the rider at your lodge gate (or test verifying it in the <strong>Rider Hub</strong> tab!).
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('rider')}
                className="px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-black flex items-center gap-1.5"
              >
                <Bike className="w-4 h-4" />
                Open Rider Hub
              </button>
              <button
                onClick={() => setActiveTab('eateries')}
                className="px-4 py-2 rounded-xl bg-[#065F46] text-white text-xs font-black"
              >
                + Order Food
              </button>
            </div>
          </div>

          {orders.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 space-y-3">
              <div className="text-4xl">🛵</div>
              <h3 className="text-lg font-extrabold">No orders placed yet</h3>
              <p className="text-xs text-slate-500">
                Order from any of our 8 Nsukka eateries or OgigeDirect to track live!
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => {
                const steps = [
                  { title: 'Order Confirmed', desc: `Paid via ${order.paymentType}` },
                  { title: 'Kitchen Packing / Runner Sourcing', desc: 'Checking pepper & hot packs' },
                  { title: 'Rider At Campus Gate', desc: order.gateNote || `Approaching ${order.zone}` },
                  { title: 'Arrived at Lodge!', desc: `Verified at ${order.landmark}` }
                ];

                return (
                  <div
                    key={order.id}
                    className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
                  >
                    <div className="bg-gradient-to-r from-[#065F46] to-[#047857] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-black text-lg">{order.id}</span>
                          <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-slate-950">
                            {steps[order.step].title}
                          </span>
                          {order.hostelDrop && (
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-950/60 text-[#FBBF24] border border-amber-400/30">
                              👥 {order.poolTitle || 'Hostel Drop'}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-emerald-100 mt-1 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#FBBF24]" />
                          <span>
                            {order.landmark} ({order.zone}) • {order.schedule}
                          </span>
                        </p>
                      </div>

                      {/* 4-Digit Customer Delivery PIN Badge */}
                      <div className="flex items-center gap-3 bg-emerald-950/75 border border-amber-400/40 px-4 py-2.5 rounded-2xl">
                        <KeyRound className="w-5 h-5 text-[#FBBF24]" />
                        <div>
                          <div className="text-[10px] uppercase tracking-wider text-emerald-200 font-bold">
                            4-Digit Gate Delivery PIN
                          </div>
                          <div className="text-lg font-black tracking-widest text-[#FBBF24]">
                            {order.deliveryPin}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 space-y-5">
                      {/* 4-Stage Visual Progress */}
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        {steps.map((st, idx) => {
                          const done = idx <= order.step;
                          const current = idx === order.step;
                          return (
                            <div
                              key={idx}
                              className={`p-3.5 rounded-2xl border transition-all ${
                                current
                                  ? 'bg-emerald-50 border-[#065F46] ring-2 ring-emerald-500/20'
                                  : done
                                  ? 'bg-slate-50 border-emerald-200'
                                  : 'bg-slate-50/50 border-slate-200 opacity-55'
                              }`}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <div
                                  className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center ${
                                    done
                                      ? 'bg-[#065F46] text-white'
                                      : 'bg-slate-200 text-slate-600'
                                  }`}
                                >
                                  {done ? '✓' : idx + 1}
                                </div>
                                <span className="text-xs font-black text-slate-900">
                                  {st.title}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 leading-snug">{st.desc}</p>
                            </div>
                          );
                        })}
                      </div>

                      {/* Rider Card + Order Items */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-2xl flex items-center justify-center">
                                🛵
                              </div>
                              <div>
                                <div className="text-[10px] font-black uppercase text-[#065F46]">
                                  Campus Bike / Shuttle Rider
                                </div>
                                <div className="font-black text-sm text-slate-900">
                                  {order.rider.name}
                                </div>
                                <div className="text-xs text-slate-500">{order.rider.bike}</div>
                              </div>
                            </div>
                            <button
                              onClick={() => handleCopy(order.rider.phone, 'Rider Phone')}
                              className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-extrabold text-[#065F46] flex items-center gap-1 shadow-sm"
                            >
                              <Phone className="w-3.5 h-3.5" />
                              Call
                            </button>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-200/70">
                            <span className="text-[11px] text-slate-500 font-semibold">
                              {order.step < 3
                                ? 'Verify PIN in Rider Hub to complete:'
                                : '✓ PIN Verified & Delivered!'}
                            </span>
                            {order.step < 3 && (
                              <button
                                onClick={() => advanceOrderStep(order.id)}
                                className="text-xs font-black text-[#065F46] hover:underline flex items-center gap-1"
                              >
                                Advance Stage →
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                            <span>Basket Summary ({order.items.length})</span>
                            <span className="text-[#065F46] font-black text-sm">
                              Total: {formatNaira(order.total)}
                            </span>
                          </div>
                          <div className="space-y-1">
                            {order.items.map((it, i) => (
                              <div key={i} className="text-xs">
                                <div className="flex justify-between font-bold text-slate-800">
                                  <span>
                                    {it.emoji} {it.qty}x {it.name}
                                  </span>
                                  <span>{formatNaira(it.price * it.qty)}</span>
                                </div>
                                {it.optionsLabel && (
                                  <div className="text-[10px] text-slate-500 pl-5">
                                    {it.optionsLabel}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      )}

      {/* ========================================================= */}
      {/* TAB 4: VENDOR PORTAL (8 EATERIES + ADD SPECIAL + STAGES)  */}
      {/* ========================================================= */}
      {activeTab === 'vendor' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
          <div className="bg-gradient-to-r from-slate-900 via-[#065F46] to-[#047857] text-white rounded-3xl p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#F59E0B] text-slate-950 mb-2">
                <Store className="w-3.5 h-3.5" />
                Live Partner Kitchen Portal
              </span>
              <h1 className="text-2xl sm:text-3xl font-black">
                Manage Nsukka Eatery Stock & Kitchen Orders
              </h1>
              <p className="text-xs sm:text-sm text-emerald-100 mt-1">
                Select any of the 8 Nsukka eateries to toggle dishes <strong>"Hot Now" / "Sold Out"</strong> or publish a new daily special live!
              </p>
            </div>
            <button
              onClick={() => setActiveTab('eateries')}
              className="self-start md:self-auto px-4 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-extrabold"
            >
              Check Live Storefront →
            </button>
          </div>

          {/* Eatery Selector Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {eateries.map((eat) => {
              const active = eat.id === selectedVendorId;
              return (
                <button
                  key={eat.id}
                  onClick={() => setSelectedVendorId(eat.id)}
                  className={`shrink-0 px-4 py-2.5 rounded-2xl text-xs font-extrabold border flex items-center gap-2 transition-all ${
                    active
                      ? 'bg-[#065F46] text-white border-[#065F46] shadow'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>{eat.emoji}</span>
                  <span>{eat.name}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Add New Daily Special + Kitchen Order Queue */}
            <div className="space-y-5">
              {/* Publish New Daily Special Form */}
              <form
                onSubmit={handleAddVendorDailySpecial}
                className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-3.5"
              >
                <div className="flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-[#065F46]" />
                  <h2 className="font-black text-sm sm:text-base text-slate-900">
                    Add Daily Special to {activeVendor.name.split(' -')[0]}
                  </h2>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  <div className="col-span-1">
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">Icon</label>
                    <select
                      value={newMenuForm.emoji}
                      onChange={(e) =>
                        setNewMenuForm({ ...newMenuForm, emoji: e.target.value })
                      }
                      className="w-full px-2 py-2 rounded-xl bg-slate-50 border border-slate-200 text-base"
                    >
                      <option value="🍲">🍲</option>
                      <option value="🫔">🫔</option>
                      <option value="🍗">🍗</option>
                      <option value="🍞">🍞</option>
                      <option value="🥗">🥗</option>
                      <option value="🌯">🌯</option>
                    </select>
                  </div>
                  <div className="col-span-3">
                    <label className="text-[11px] font-bold text-slate-500 block mb-1">
                      Dish Name
                    </label>
                    <input
                      type="text"
                      value={newMenuForm.name}
                      onChange={(e) =>
                        setNewMenuForm({ ...newMenuForm, name: e.target.value })
                      }
                      placeholder="e.g. Hot Ukwa & Dry Fish Special"
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">
                    Price (₦)
                  </label>
                  <input
                    type="number"
                    value={newMenuForm.price}
                    onChange={(e) =>
                      setNewMenuForm({ ...newMenuForm, price: e.target.value })
                    }
                    placeholder="e.g. 2500"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">
                    Short Description
                  </label>
                  <input
                    type="text"
                    value={newMenuForm.description}
                    onChange={(e) =>
                      setNewMenuForm({ ...newMenuForm, description: e.target.value })
                    }
                    placeholder="Freshly cooked batch with Nsukka spice..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs font-black shadow-sm"
                >
                  + Publish Live as "Hot Now"
                </button>
              </form>

              {/* Active Kitchen Orders Control */}
              <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h2 className="font-black text-base text-slate-900">
                  Active Kitchen Dispatch Queue ({orders.filter((o) => o.step < 3).length})
                </h2>
                {orders.filter((o) => o.step < 3).length === 0 ? (
                  <p className="text-xs text-slate-500">All orders dispatched & delivered!</p>
                ) : (
                  orders
                    .filter((o) => o.step < 3)
                    .map((o) => (
                      <div
                        key={o.id}
                        className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-black text-sm text-[#065F46]">{o.id}</span>
                          <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                            Stage {o.step + 1}/4
                          </span>
                        </div>
                        <div className="text-xs font-bold text-slate-800">
                          {o.customer} • {o.landmark}
                        </div>
                        <div className="text-[11px] text-slate-600">
                          {o.items.map((i) => `${i.qty}x ${i.name}`).join(', ')}
                        </div>
                        {o.step < 2 ? (
                          <button
                            onClick={() => {
                              advanceOrderStep(o.id);
                              showToast(`Order ${o.id} advanced to next kitchen/dispatch stage!`);
                            }}
                            className="w-full py-2 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-slate-950 text-xs font-black"
                          >
                            {o.step === 0
                              ? 'Start Kitchen Packing →'
                              : 'Hand Over to Campus Rider →'}
                          </button>
                        ) : (
                          <button
                            onClick={() => setActiveTab('rider')}
                            className="w-full py-2 rounded-xl bg-emerald-100 text-[#065F46] text-xs font-black"
                          >
                            With Rider — Verify PIN in Rider Hub →
                          </button>
                        )}
                      </div>
                    ))
                )}
              </div>
            </div>

            {/* Right: Selected Eatery Live Stock Toggles */}
            <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4 h-fit">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-2xl">
                    {activeVendor.emoji}
                  </div>
                  <div>
                    <h2 className="font-black text-lg text-slate-900">{activeVendor.name}</h2>
                    <p className="text-xs text-slate-500">{activeVendor.location}</p>
                  </div>
                </div>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-50 text-[#065F46]">
                  {activeVendor.menu.filter((m) => m.status !== 'Sold Out').length} of{' '}
                  {activeVendor.menu.length} Dishes Live
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {activeVendor.menu.map((item) => {
                  const isAvailable = item.status !== 'Sold Out';
                  return (
                    <div
                      key={item.id}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-2xl">{item.emoji}</span>
                        <div className="min-w-0">
                          <div
                            className={`text-sm font-black truncate ${
                              isAvailable ? 'text-slate-900' : 'line-through text-slate-400'
                            }`}
                          >
                            {item.name}
                          </div>
                          <div className="text-xs text-slate-500">
                            {formatNaira(item.price)} • {item.description}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleMenuItemStatus(activeVendor.id, item.id)}
                        className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black border transition-all ${
                          isAvailable
                            ? 'bg-emerald-50 text-[#065F46] border-emerald-300 hover:bg-emerald-100'
                            : 'bg-slate-100 text-slate-500 border-slate-300 hover:bg-slate-200'
                        }`}
                      >
                        {isAvailable ? (
                          <>
                            <ToggleRight className="w-5 h-5 text-[#065F46]" />
                            <span>Hot Now</span>
                          </>
                        ) : (
                          <>
                            <ToggleLeft className="w-5 h-5 text-slate-400" />
                            <span>Sold Out</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ========================================================= */}
      {/* TAB 5: CAMPUS RIDER DISPATCH HUB (LIVE PIN VERIFICATION)  */}
      {/* ========================================================= */}
      {activeTab === 'rider' && (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
          {/* Rider Earnings Banner */}
          <div className="bg-gradient-to-r from-[#065F46] via-[#047857] to-slate-900 text-white rounded-3xl p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#F59E0B] text-slate-950">
                <Bike className="w-3.5 h-3.5" />
                UNN Shuttle & Okada Dispatch Hub
              </span>
              <h1 className="text-2xl sm:text-3xl font-black">
                Obinna ("Lion Express #04") • Active Shift
              </h1>
              <p className="text-xs sm:text-sm text-emerald-100">
                Enter the customer’s 4-Digit Delivery PIN at their hostel/lodge gate to complete trip & unlock instant rider payout!
              </p>
            </div>

            <div className="flex items-center gap-3 bg-black/35 border border-white/15 px-5 py-3.5 rounded-2xl shrink-0">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-emerald-200 font-bold">
                  Today’s Rider Earnings
                </div>
                <div className="text-2xl font-black text-[#FBBF24]">
                  {formatNaira(riderEarningsToday)}
                </div>
                <div className="text-[11px] text-emerald-100">
                  {riderCompletedTrips} Verified Lodge Drops
                </div>
              </div>
            </div>
          </div>

          {/* Active Deliveries Requiring 4-Digit PIN */}
          <div className="space-y-4">
            <h2 className="text-lg font-black text-slate-900">
              Active Batch & Lodge Deliveries ({orders.filter((o) => o.step < 3).length})
            </h2>

            {orders.filter((o) => o.step < 3).length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 space-y-3">
                <div className="text-4xl">✅</div>
                <h3 className="text-lg font-black text-slate-900">
                  All assigned lodge deliveries completed!
                </h3>
                <p className="text-xs text-slate-500">
                  Place a new test order from Eateries or OgigeDirect to simulate another live rider dispatch & PIN drop.
                </p>
                <button
                  onClick={() => setActiveTab('eateries')}
                  className="px-4 py-2.5 rounded-xl bg-[#065F46] text-white text-xs font-black"
                >
                  Create New Customer Order
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {orders
                  .filter((o) => o.step < 3)
                  .map((order) => (
                    <div
                      key={order.id}
                      className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-black text-base text-[#065F46]">{order.id}</span>
                            {order.hostelDrop && (
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-950">
                                👥 Hostel Drop Batch
                              </span>
                            )}
                          </div>
                          <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-50 text-[#065F46] border border-emerald-200">
                            +{formatNaira(order.riderPayout)} Payout
                          </span>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                          <div className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-[#065F46]" />
                            Drop: {order.landmark} ({order.zone})
                          </div>
                          <div className="text-[11px] text-amber-800 font-semibold">
                            🧭 Route: {order.gateNote || 'Via UNN Main / Enugu Rd'}
                          </div>
                          <div className="text-xs text-slate-600 pt-1">
                            Receiver: <strong>{order.customer}</strong> ({order.phone})
                          </div>
                        </div>

                        <div className="text-xs text-slate-600 space-y-1">
                          <div className="font-bold text-slate-400 uppercase text-[10px]">
                            Packages to Hand Over:
                          </div>
                          {order.items.map((it, idx) => (
                            <div key={idx} className="font-semibold text-slate-800">
                              {it.emoji} {it.qty}x {it.name}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 4-Digit Delivery PIN Verification Input */}
                      <div className="pt-3 border-t border-slate-100 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                            <KeyRound className="w-4 h-4 text-[#F59E0B]" />
                            Enter Customer 4-Digit PIN
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              setPinInputs((prev) => ({
                                ...prev,
                                [order.id]: order.deliveryPin
                              }))
                            }
                            className="text-[11px] font-extrabold text-[#065F46] underline"
                          >
                            Auto-fill Demo PIN ({order.deliveryPin})
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            maxLength={4}
                            value={pinInputs[order.id] || ''}
                            onChange={(e) =>
                              setPinInputs((prev) => ({
                                ...prev,
                                [order.id]: e.target.value.replace(/\D/g, '')
                              }))
                            }
                            placeholder="e.g. 6184"
                            className="w-32 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-center font-black tracking-widest text-sm focus:outline-none focus:border-[#065F46]"
                          />
                          <button
                            onClick={() => handleVerifyDeliveryPin(order)}
                            className="flex-1 py-2.5 px-4 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <PackageCheck className="w-4 h-4 text-[#FBBF24]" />
                            Verify PIN & Complete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </main>
      )}

      {/* ========================================================= */}
      {/* MODAL A: LANDMARK & LODGE ZONE SELECTOR (5 AUTHENTIC ZONES)*/}
      {/* ========================================================= */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full sm:max-w-xl rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[88vh] flex flex-col">
            <div className="bg-[#065F46] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-5 h-5 text-[#FBBF24]" />
                <div>
                  <h2 className="font-black text-lg">Select Nsukka / UNN Drop Landmark</h2>
                  <p className="text-xs text-emerald-100">
                    Exact hostel porters’ lodges & off-campus zones for accurate bike routing
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsLocationModalOpen(false)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5">
              {NSUKKA_ZONES.map((group) => (
                <div key={group.zone} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                      {group.zone}
                    </h3>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 text-[#065F46]">
                      {group.badge}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {group.landmarks.map((lm) => {
                      const active = selectedLandmark === lm;
                      return (
                        <button
                          key={lm}
                          onClick={() => {
                            setSelectedZone(group.zone);
                            setSelectedLandmark(lm);
                            setIsLocationModalOpen(false);
                            showToast(`Drop landmark set to ${lm} (${group.zone})`);
                          }}
                          className={`p-3 rounded-2xl border text-left text-xs font-bold flex items-center justify-between transition-all ${
                            active
                              ? 'bg-emerald-50 border-[#065F46] text-[#065F46] shadow-sm'
                              : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                          }`}
                        >
                          <span className="pr-2">{lm}</span>
                          {active && <CheckCircle2 className="w-4 h-4 text-[#065F46] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL B: LIONWALLET & LIONPOINTS REWARDS DRAWER           */}
      {/* ========================================================= */}
      {isWalletModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-gradient-to-r from-[#065F46] to-[#047857] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Wallet className="w-6 h-6 text-[#FBBF24]" />
                <div>
                  <h2 className="font-black text-lg">LionWallet & LionPoints</h2>
                  <p className="text-xs text-emerald-100">
                    Zero failed student bank transfers • Instant campus rewards
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsWalletModalOpen(false)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5">
              {/* Balance Card */}
              <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-[#065F46] to-emerald-800 text-white p-5 shadow-md flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-emerald-200 font-bold">
                    Available LionWallet Balance
                  </div>
                  <div className="text-3xl font-black mt-1">{formatNaira(walletBalance)}</div>
                  <div className="text-xs text-[#FBBF24] font-extrabold mt-1 flex items-center gap-1">
                    <Award className="w-4 h-4" />
                    {lionPoints} LionPoints Available
                  </div>
                </div>
                <div className="text-4xl">🦁</div>
              </div>

              {/* Instant OPay / PalmPay Top-Up Simulator */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                  1-Tap OPay / PalmPay Instant Top-Up
                </h3>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { amt: 2000, provider: 'OPay' },
                    { amt: 5000, provider: 'PalmPay' },
                    { amt: 10000, provider: 'OPay' }
                  ].map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleTopUpWallet(opt.amt, opt.provider)}
                      className="p-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 text-center transition-all"
                    >
                      <div className="text-sm font-black text-[#065F46]">
                        +{formatNaira(opt.amt)}
                      </div>
                      <div className="text-[10px] font-bold text-slate-600 mt-0.5">
                        via {opt.provider}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Redeem LionPoints for Vouchers */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                    Redeem LionPoints Rewards
                  </h3>
                  {activeReward && (
                    <span className="text-[11px] font-extrabold text-[#065F46] bg-emerald-50 px-2 py-0.5 rounded-full">
                      Active: {activeReward.label}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl border border-amber-200 bg-amber-50/60 flex flex-col justify-between gap-3">
                    <div>
                      <div className="text-xs font-black text-slate-900">
                        🛵 Free Delivery Pass
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        Waives 100% of bike delivery fee on your next Nsukka order.
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        handleRedeemPoints(100, {
                          type: 'free_delivery',
                          label: 'Free Delivery Pass'
                        })
                      }
                      className="w-full py-2 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-slate-950 text-xs font-black"
                    >
                      Redeem (100 LionPoints)
                    </button>
                  </div>

                  <div className="p-3.5 rounded-2xl border border-emerald-200 bg-emerald-50/60 flex flex-col justify-between gap-3">
                    <div>
                      <div className="text-xs font-black text-slate-900">
                        🍞 Free VTE Bread Voucher
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        Takes ₦1,500 off your basket immediately at checkout!
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        handleRedeemPoints(200, {
                          type: 'vte_voucher',
                          label: '₦1,500 VTE Bread Voucher'
                        })
                      }
                      className="w-full py-2 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs font-black"
                    >
                      Redeem (200 LionPoints)
                    </button>
                  </div>
                </div>
              </div>

              {/* Recent Transactions */}
              <div className="space-y-2">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Recent Wallet Activity
                </h3>
                <div className="space-y-1.5">
                  {walletHistory.slice(0, 6).map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs"
                    >
                      <div>
                        <div className="font-bold text-slate-800">{tx.title}</div>
                        <div className="text-[10px] text-slate-400">{tx.time}</div>
                      </div>
                      <span
                        className={`font-black ${
                          tx.positive ? 'text-[#047857]' : 'text-slate-800'
                        }`}
                      >
                        {tx.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* v2.1: Saved-data controls */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                <p className="text-[11px] text-slate-500">
                  Your wallet, basket and orders are saved on this device.
                </p>
                <button
                  onClick={handleResetDemoData}
                  className="shrink-0 inline-flex items-center gap-1.5 text-[11px] font-black text-red-700 hover:text-red-800 px-2.5 py-1.5 rounded-lg border border-red-200 hover:bg-red-50"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reset demo data
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL C: LIVE HOSTEL DROP LODGE POOLS DRAWER              */}
      {/* ========================================================= */}
      {isPoolDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full sm:max-w-xl rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[88vh] flex flex-col">
            <div className="bg-[#065F46] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Users className="w-5 h-5 text-[#FBBF24]" />
                <div>
                  <h2 className="font-black text-lg">Live Hostel Drop Lodge Pools</h2>
                  <p className="text-xs text-emerald-100">
                    Join an active countdown pool in your lodge to split bike fees down to ₦150!
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsPoolDrawerOpen(false)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4">
              <div className="flex items-center justify-between bg-amber-50 border border-amber-200 p-3.5 rounded-2xl">
                <div className="text-xs">
                  <div className="font-black text-slate-900">
                    Don’t see your hostel or lodge active?
                  </div>
                  <div className="text-slate-600">
                    Start a 15-min pool for <strong>{selectedLandmark}</strong> & invite lodge neighbors!
                  </div>
                </div>
                <button
                  onClick={handleStartNewPool}
                  className="shrink-0 px-3.5 py-2 rounded-xl bg-[#065F46] text-white text-xs font-black"
                >
                  + Start Pool
                </button>
              </div>

              <div className="space-y-3">
                {lodgePools.map((pool) => {
                  const isJoined = joinedPoolId === pool.id && hostelDropActive;
                  const inviteLink = `https://chopnsukka.ng/pool/${pool.id}?lodge=${encodeURIComponent(
                    pool.landmark
                  )}`;
                  return (
                    <div
                      key={pool.id}
                      className={`p-4 rounded-2xl border transition-all space-y-3 ${
                        isJoined
                          ? 'bg-emerald-50/70 border-[#065F46]'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-black text-sm text-slate-900">{pool.title}</h3>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-950">
                              {pool.joined}/{pool.capacity} Joined
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {pool.zone} • Closes in{' '}
                            <strong className="text-orange-600">
                              {formatTimer(pool.secondsLeft)}
                            </strong>
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-black text-[#065F46]">
                            {formatNaira(pool.fee)} Fee
                          </div>
                          <div className="text-[10px] line-through text-slate-400">₦600 Solo</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/60">
                        <button
                          onClick={() =>
                            handleCopy(
                              `Join my ChopNsukka Hostel Drop pool at ${pool.landmark} (${formatNaira(
                                pool.fee
                              )} delivery! Closes in ${formatTimer(pool.secondsLeft)}): ${inviteLink}`,
                              'WhatsApp Lodge Invite Link'
                            )
                          }
                          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold flex items-center gap-1.5"
                        >
                          <Share2 className="w-3.5 h-3.5 text-[#065F46]" />
                          Copy WhatsApp Invite
                        </button>

                        <button
                          onClick={() => {
                            handleJoinPool(pool);
                            setIsPoolDrawerOpen(false);
                          }}
                          className={`px-4 py-1.5 rounded-xl text-xs font-black ${
                            isJoined
                              ? 'bg-[#065F46] text-white'
                              : 'bg-[#F59E0B] hover:bg-[#FBBF24] text-slate-950'
                          }`}
                        >
                          {isJoined ? '✓ Joined Pool' : 'Join Lodge Pool'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL D: MEAL CUSTOMIZATION (NSUKKA YELLOW PEPPER & ADDONS)*/}
      {/* ========================================================= */}
      {customizingTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-[#065F46] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{customizingTarget.item.emoji}</span>
                <div>
                  <h3 className="font-black text-base leading-tight">
                    {customizingTarget.item.name}
                  </h3>
                  <p className="text-xs text-emerald-100">{customizingTarget.eatery.name}</p>
                </div>
              </div>
              <button
                onClick={() => setCustomizingTarget(null)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5">
              {/* Nsukka Yellow Pepper Heat Level */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                  1. Nsukka Yellow Pepper Heat Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {PEPPER_LEVELS.map((lvl) => {
                    const active = customPepper === lvl.id;
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setCustomPepper(lvl.id)}
                        className={`p-2.5 rounded-2xl border text-center transition-all ${
                          active
                            ? 'bg-amber-50 border-[#F59E0B] ring-2 ring-amber-400/30'
                            : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <div className="text-lg">{lvl.emoji}</div>
                        <div className="text-xs font-black text-slate-900 mt-0.5">{lvl.id}</div>
                        <div className="text-[10px] text-slate-500">{lvl.sub}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Add-ons */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-slate-500 block">
                  2. Popular Student Add-Ons
                </label>
                <div className="space-y-2">
                  {MEAL_ADDONS.map((addon) => {
                    const checked = customAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleCustomAddon(addon.id)}
                        className={`w-full p-3 rounded-2xl border flex items-center justify-between text-xs font-bold transition-all ${
                          checked
                            ? 'bg-emerald-50 border-[#065F46] text-[#065F46]'
                            : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{addon.emoji}</span>
                          <span>{addon.name}</span>
                        </span>
                        <span className="font-black">+{formatNaira(addon.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Special Kitchen Note */}
              <div>
                <label className="text-xs font-black uppercase tracking-wider text-slate-500 block mb-1.5">
                  3. Special Kitchen Note (Optional)
                </label>
                <input
                  type="text"
                  value={customItemNote}
                  onChange={(e) => setCustomItemNote(e.target.value)}
                  placeholder="e.g. More stew, thigh chicken piece if available..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium"
                />
              </div>

              {/* Quantity & Add Action */}
              <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2 bg-slate-100 rounded-2xl p-1.5">
                  <button
                    type="button"
                    onClick={() => setCustomQty((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-xl bg-white shadow-sm flex items-center justify-center font-black"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-black text-sm min-w-[24px] text-center">{customQty}</span>
                  <button
                    type="button"
                    onClick={() => setCustomQty((q) => q + 1)}
                    className="w-8 h-8 rounded-xl bg-[#065F46] text-white shadow-sm flex items-center justify-center font-black"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={confirmCustomizedAddToCart}
                  className="flex-1 py-3.5 px-4 rounded-2xl bg-[#065F46] hover:bg-[#047857] text-white font-black text-xs sm:text-sm shadow-md"
                >
                  Add to Basket •{' '}
                  {formatNaira(
                    (customizingTarget.item.price +
                      MEAL_ADDONS.filter((a) => customAddons.includes(a.id)).reduce(
                        (s, a) => s + a.price,
                        0
                      )) *
                      customQty
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL E: LIONESCROW P2P BUY & RELEASE MODAL               */}
      {/* ========================================================= */}
      {activeEscrowItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-[#065F46] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#FBBF24]" />
                <h3 className="font-black text-base">LionEscrow Campus Protection</h3>
              </div>
              <button
                onClick={() => setActiveEscrowItem(null)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-3xl">{activeEscrowItem.emoji}</span>
                <div>
                  <div className="font-black text-sm text-slate-900">
                    {activeEscrowItem.title}
                  </div>
                  <div className="text-xs text-slate-500">
                    {activeEscrowItem.seller} • {activeEscrowItem.lodge}
                  </div>
                  <div className="text-base font-black text-[#065F46] mt-0.5">
                    {formatNaira(activeEscrowItem.price)}
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-600 bg-amber-50 border border-amber-200 p-3.5 rounded-2xl">
                <div className="font-black text-amber-950">3-Step Zero-Scam Escrow Flow:</div>
                <div>1. Your payment is locked in ChopNsukka Escrow Vault (Seller cannot touch it yet).</div>
                <div>2. Visit <strong>{activeEscrowItem.lodge}</strong> to test & inspect the item physically.</div>
                <div>
                  3. Satisfied? Click <strong>Confirm Inspection & Release Funds</strong> using Escrow Code{' '}
                  <strong className="text-[#065F46]">{activeEscrowItem.escrowPin}</strong>.
                </div>
              </div>

              {activeEscrowItem.status === 'Available' ? (
                <div className="space-y-2">
                  <button
                    onClick={() => handleHoldInEscrow(activeEscrowItem, false)}
                    className="w-full py-3.5 rounded-2xl bg-[#F59E0B] hover:bg-[#FBBF24] text-slate-950 font-black text-xs sm:text-sm shadow"
                  >
                    Lock {formatNaira(activeEscrowItem.price)} in LionEscrow Vault
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                    <div className="text-[11px] font-bold text-slate-500">
                      FUNDS CURRENTLY HELD SAFELY • ESCROW RELEASE CODE
                    </div>
                    <div className="text-xl font-black tracking-widest text-[#065F46]">
                      {activeEscrowItem.escrowPin}
                    </div>
                  </div>
                  <button
                    onClick={() => handleReleaseEscrowFunds(activeEscrowItem)}
                    className="w-full py-3.5 rounded-2xl bg-[#065F46] hover:bg-[#047857] text-white font-black text-xs sm:text-sm shadow"
                  >
                    ✓ Confirm Physical Inspection & Release Funds
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL F: LIST NEW CAMPUS DECLUTTER ITEM                   */}
      {/* ========================================================= */}
      {isListDeclutterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <form
            onSubmit={handleCreateDeclutterListing}
            className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="bg-[#065F46] text-white p-5 flex items-center justify-between">
              <h3 className="font-black text-base">+ List Lodge Item on Campus Declutter</h3>
              <button
                type="button"
                onClick={() => setIsListDeclutterOpen(false)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-3.5">
              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">Icon</label>
                  <select
                    value={newDeclutterForm.emoji}
                    onChange={(e) =>
                      setNewDeclutterForm({ ...newDeclutterForm, emoji: e.target.value })
                    }
                    className="w-full px-2 py-2 rounded-xl bg-slate-50 border border-slate-200 text-base"
                  >
                    <option value="🧊">🧊</option>
                    <option value="🛏️">🛏️</option>
                    <option value="🪭">🪭</option>
                    <option value="🧯">🧯</option>
                    <option value="🪑">🪑</option>
                    <option value="📺">📺</option>
                  </select>
                </div>
                <div className="col-span-3">
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">
                    Item Title
                  </label>
                  <input
                    type="text"
                    required
                    value={newDeclutterForm.title}
                    onChange={(e) =>
                      setNewDeclutterForm({ ...newDeclutterForm, title: e.target.value })
                    }
                    placeholder="e.g. Reading Table & Swivel Chair"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">
                    Price (₦)
                  </label>
                  <input
                    type="number"
                    required
                    value={newDeclutterForm.price}
                    onChange={(e) =>
                      setNewDeclutterForm({ ...newDeclutterForm, price: e.target.value })
                    }
                    placeholder="25000"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">
                    Condition
                  </label>
                  <input
                    type="text"
                    value={newDeclutterForm.condition}
                    onChange={(e) =>
                      setNewDeclutterForm({ ...newDeclutterForm, condition: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">
                    Your Name & Level
                  </label>
                  <input
                    type="text"
                    value={newDeclutterForm.seller}
                    onChange={(e) =>
                      setNewDeclutterForm({ ...newDeclutterForm, seller: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">
                    Inspection Lodge
                  </label>
                  <input
                    type="text"
                    value={newDeclutterForm.lodge}
                    onChange={(e) =>
                      setNewDeclutterForm({ ...newDeclutterForm, lodge: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 block mb-1">
                  Item Details
                </label>
                <textarea
                  rows={2}
                  value={newDeclutterForm.description}
                  onChange={(e) =>
                    setNewDeclutterForm({ ...newDeclutterForm, description: e.target.value })
                  }
                  placeholder="Graduating next week, neat condition..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-[#065F46] hover:bg-[#047857] text-white font-black text-xs sm:text-sm"
              >
                Publish Protected Escrow Listing
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL G: SLIDE-OVER CART & 4 NSUKKA CHECKOUT METHODS      */}
      {/* ========================================================= */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="bg-white w-full max-w-lg h-full shadow-2xl flex flex-col justify-between overflow-hidden">
            <div className="bg-[#065F46] text-white px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#FBBF24]" />
                <div>
                  <h2 className="font-black text-base sm:text-lg">LionBites Super-App Basket</h2>
                  <p className="text-[11px] text-emerald-100 truncate max-w-[260px]">
                    Drop: {selectedLandmark} ({selectedZone})
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    onClick={() => setCart([])}
                    className="text-xs font-bold text-emerald-200 hover:text-white px-2 py-1"
                  >
                    Clear
                  </button>
                )}
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <div className="text-5xl">🫔</div>
                  <h3 className="text-lg font-black text-slate-800">Your basket is empty</h3>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">
                    Add hot Okpa Nsukka, VTE Jumbo Bread, Chitis Smoky Jollof, or Ogige Market bundles!
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-5 py-2.5 rounded-2xl bg-[#065F46] text-white text-xs font-black"
                  >
                    Explore Nsukka Spots
                  </button>
                </div>
              ) : (
                <>
                  {/* Hostel Drop Pool Banner inside Cart */}
                  <div
                    className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${
                      hostelDropActive
                        ? 'bg-emerald-50 border-emerald-300'
                        : 'bg-amber-50 border-amber-200'
                    }`}
                  >
                    <div className="text-xs">
                      <div className="font-black text-slate-900 flex items-center gap-1.5">
                        <Users className="w-4 h-4 text-[#065F46]" />
                        {hostelDropActive
                          ? `${currentJoinedPool.title} (${formatNaira(pooledFee)} Fee)`
                          : 'Turn ON Hostel Drop to save up to ₦450'}
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        {hostelDropActive
                          ? `Saving ${formatNaira(hostelDropSavings)} on bike delivery!`
                          : 'Split bike fee with lodge neighbors'}
                      </p>
                    </div>
                    <button
                      onClick={() => setHostelDropActive(!hostelDropActive)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black shrink-0 ${
                        hostelDropActive
                          ? 'bg-[#065F46] text-white'
                          : 'bg-[#F59E0B] text-slate-950'
                      }`}
                    >
                      {hostelDropActive ? 'Pool ON' : 'Join Pool'}
                    </button>
                  </div>

                  {/* Cart Items */}
                  <div className="space-y-2.5">
                    {cart.map((item) => (
                      <div
                        key={item.cartKey}
                        className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80"
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span className="text-2xl">{item.emoji}</span>
                          <div className="min-w-0">
                            <div className="text-xs font-black text-slate-900 truncate">
                              {item.name}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">
                              {item.eateryName} • {formatNaira(item.price)}
                            </div>
                            {item.optionsLabel && (
                              <div className="text-[10px] font-bold text-[#065F46] mt-0.5">
                                {item.optionsLabel}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl px-1.5 py-1 shrink-0">
                          <button
                            onClick={() => updateCartQty(item.cartKey, -1)}
                            className="w-6 h-6 rounded-lg hover:bg-slate-100 flex items-center justify-center"
                          >
                            {item.qty === 1 ? (
                              <Trash2 className="w-3.5 h-3.5 text-red-500" />
                            ) : (
                              <Minus className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <span className="text-xs font-black min-w-[18px] text-center">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateCartQty(item.cartKey, 1)}
                            className="w-6 h-6 rounded-lg bg-[#065F46] text-white flex items-center justify-center"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Receiver Info */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 block mb-1">
                        Receiver Name
                      </label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 block mb-1">
                        Gate Phone Number
                      </label>
                      <input
                        type="text"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                  </div>

                  {/* Totals & Active Reward Breakdown */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Subtotal ({cartCount} items)</span>
                      <span className="font-bold text-slate-900">{formatNaira(cartSubtotal)}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-600">
                      <span className="flex items-center gap-1.5">
                        Delivery ({selectedZone})
                        {hostelDropActive && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-[#065F46]">
                            Saved {formatNaira(hostelDropSavings)}
                          </span>
                        )}
                      </span>
                      <span className="font-bold text-slate-900">
                        {hostelDropActive && (
                          <span className="line-through text-slate-400 mr-1">₦600</span>
                        )}
                        {formatNaira(rawDeliveryFee)}
                      </span>
                    </div>
                    {activeReward && (
                      <div className="flex justify-between text-emerald-700 font-extrabold">
                        <span>🎁 {activeReward.label}</span>
                        <span>-{formatNaira(rewardDiscount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-base font-black text-slate-950 pt-2 border-t border-slate-200">
                      <span>Total Payable</span>
                      <span className="text-[#065F46]">{formatNaira(cartTotal)}</span>
                    </div>
                  </div>

                  {/* 4 NSUKKA PAYMENT METHODS */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                      Select Payment Method (4 Local Options)
                    </h3>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: 'wallet', label: 'LionWallet', sub: '+50 pts', icon: Wallet },
                        { id: 'transfer', label: 'OPay / Bank', sub: 'Virtual Acct', icon: Building2 },
                        { id: 'gift', label: 'Gift-a-Meal', sub: 'Sponsor Link', icon: Gift },
                        { id: 'whatsapp', label: 'WhatsApp', sub: 'Bot Order', icon: MessageCircle }
                      ].map((pm) => {
                        const Icon = pm.icon;
                        const active = paymentMethod === pm.id;
                        return (
                          <button
                            key={pm.id}
                            onClick={() => setPaymentMethod(pm.id)}
                            className={`p-2.5 rounded-xl border text-center transition-all ${
                              active
                                ? 'bg-emerald-50 border-[#065F46] text-[#065F46] shadow-sm'
                                : 'bg-white border-slate-200 text-slate-600'
                            }`}
                          >
                            <Icon className="w-4 h-4 mx-auto mb-1" />
                            <div className="text-[11px] font-black leading-tight">{pm.label}</div>
                            <div className="text-[9px] font-bold opacity-75">{pm.sub}</div>
                          </button>
                        );
                      })}
                    </div>

                    {/* 1. LIONWALLET INSTANT PAY */}
                    {paymentMethod === 'wallet' && (
                      <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-[#065F46] text-white space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-emerald-200">
                            LionWallet Balance: <strong className="text-white">{formatNaira(walletBalance)}</strong>
                          </span>
                          <button
                            onClick={() => setIsWalletModalOpen(true)}
                            className="text-[11px] font-black text-[#FBBF24] underline"
                          >
                            + Top Up
                          </button>
                        </div>
                        <button
                          disabled={isVerifyingPayment}
                          onClick={() => handlePlaceOrder('LionWallet Instant Pay')}
                          className="w-full py-3.5 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-slate-950 font-black text-sm shadow-md"
                        >
                          {isVerifyingPayment
                            ? 'Processing Wallet Pay...'
                            : `Pay ${formatNaira(cartTotal)} Now & Earn +50 LionPoints`}
                        </button>
                      </div>
                    )}

                    {/* 2. OPAY / MONNIFY VIRTUAL ACCOUNT */}
                    {paymentMethod === 'transfer' && (
                      <div className="p-4 rounded-2xl bg-[#065F46] text-white space-y-3">
                        <div className="bg-black/30 p-3 rounded-xl flex items-center justify-between border border-white/10">
                          <div>
                            <div className="text-[10px] uppercase text-emerald-200">
                              Monnify / OPay Instant Virtual Account
                            </div>
                            <div className="text-lg font-black tracking-wider text-[#FBBF24]">
                              {virtualAccountNumber}
                            </div>
                            <div className="text-[11px] text-white/90">
                              ChopNsukka Checkout • {formatNaira(cartTotal)}
                            </div>
                          </div>
                          <button
                            onClick={() =>
                              handleCopy(virtualAccountNumber, 'Virtual Account Number')
                            }
                            className="px-3 py-2 rounded-xl bg-[#F59E0B] text-slate-950 text-xs font-black flex items-center gap-1"
                          >
                            {copiedText === 'Virtual Account Number' ? (
                              <>
                                <Check className="w-3.5 h-3.5" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" /> Copy
                              </>
                            )}
                          </button>
                        </div>
                        <button
                          disabled={isVerifyingPayment}
                          onClick={() => handlePlaceOrder('OPay / Monnify Transfer')}
                          className="w-full py-3.5 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-slate-950 font-black text-sm shadow"
                        >
                          {isVerifyingPayment
                            ? 'Confirming Bank Transfer...'
                            : 'Simulate Transfer Confirmed — Dispatch Order'}
                        </button>
                      </div>
                    )}

                    {/* 3. GIFT-A-MEAL SHAREABLE LINK */}
                    {paymentMethod === 'gift' && (
                      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-3">
                        <div className="text-xs font-black text-amber-950">
                          🎓 Send link to Parent, Alumni, or Partner to pay {formatNaira(cartTotal)}!
                        </div>
                        <input
                          type="text"
                          value={giftNote}
                          onChange={(e) => setGiftNote(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-white border border-amber-300 text-xs"
                        />
                        <div className="p-2.5 rounded-xl bg-white border border-amber-200 flex items-center justify-between gap-2">
                          <span className="text-[11px] text-slate-600 truncate">
                            {giftShareLink}
                          </span>
                          <button
                            onClick={() => handleCopy(giftShareLink, 'Gift-a-Meal Link')}
                            className="shrink-0 px-3 py-1.5 rounded-lg bg-[#F59E0B] text-slate-950 text-xs font-black"
                          >
                            Copy Link
                          </button>
                        </div>
                        <button
                          disabled={isVerifyingPayment}
                          onClick={() => handlePlaceOrder('Gift-a-Meal Sponsor Link')}
                          className="w-full py-3 rounded-xl bg-[#065F46] text-white font-black text-xs sm:text-sm"
                        >
                          {isVerifyingPayment
                            ? 'Activating Sponsor Payment...'
                            : 'Simulate Sponsor Paid — Dispatch Meal'}
                        </button>
                      </div>
                    )}

                    {/* 4. WHATSAPP BOT FAST CHECKOUT */}
                    {paymentMethod === 'whatsapp' && (
                      <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black text-[#065F46]">
                            1-Tap WhatsApp Bot Summary
                          </span>
                          <button
                            onClick={() => handleCopy(whatsappMessagePreview, 'WhatsApp Order')}
                            className="text-[11px] font-black text-[#065F46] underline"
                          >
                            Copy Text
                          </button>
                        </div>
                        <pre className="text-[10px] bg-white p-3 rounded-xl border border-emerald-200 text-slate-700 whitespace-pre-wrap font-mono max-h-32 overflow-y-auto">
                          {whatsappMessagePreview}
                        </pre>
                        <button
                          type="button"
                          onClick={() => openInWhatsApp(whatsappMessagePreview)}
                          className="w-full py-3 rounded-xl border-2 border-[#047857] text-[#047857] hover:bg-emerald-100 font-black text-sm flex items-center justify-center gap-2"
                        >
                          <Share2 className="w-4 h-4" />
                          Open Summary in WhatsApp
                        </button>
                        <button
                          disabled={isVerifyingPayment}
                          onClick={() => handlePlaceOrder('WhatsApp Bot Dispatch')}
                          className="w-full py-3.5 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white font-black text-sm flex items-center justify-center gap-2"
                        >
                          <MessageCircle className="w-4 h-4" />
                          {isVerifyingPayment
                            ? 'Dispatching via Bot...'
                            : 'Dispatch via WhatsApp Bot & Generate PIN'}
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MOBILE 5-TAB PERSISTENT BOTTOM NAVIGATION                 */}
      {/* ========================================================= */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 shadow-2xl px-1.5 py-1.5">
        <div className="grid grid-cols-5 gap-1">
          {[
            { id: 'eateries', label: 'Eateries', icon: UtensilsCrossed },
            { id: 'ogige', label: 'OgigeDirect', icon: ShoppingBasket },
            {
              id: 'orders',
              label: 'Tracker',
              icon: Navigation,
              count: orders.filter((o) => o.step < 3).length
            },
            { id: 'vendor', label: 'Vendor', icon: Store },
            {
              id: 'rider',
              label: 'Rider Hub',
              icon: Bike,
              count: orders.filter((o) => o.step < 3).length
            }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === 'eateries') setSelectedEateryId(null);
                }}
                className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-black transition-all ${
                  active ? 'text-[#065F46] bg-emerald-50' : 'text-slate-500'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="truncate max-w-full px-0.5">{tab.label}</span>
                {tab.count > 0 && (
                  <span className="absolute top-1 right-2.5 w-4 h-4 rounded-full bg-[#F59E0B] text-slate-950 text-[9px] font-black flex items-center justify-center">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}