import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, Baby, Heart, Shield, BrainCircuit, LineChart, Archive, FileText,
  HelpCircle, Settings, Bell, Search, Sun, Moon, Calendar, Globe, Menu, ChevronLeft,
  ChevronRight, Plus, Check, Trash2, ArrowUpRight, Award, Trophy, Zap,
  AlertTriangle, Activity, Download, Maximize2, MessageSquare, Send, X, RefreshCw, Cpu,
  UserPlus, Upload, Sparkles, Brain, ClipboardPlus, Scan, ShieldAlert, ShoppingBag, Syringe
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './Dashboard.css';

// Custom CountUp Component for premium numeric reveal animations
function CountUp({ end, prefix = "", suffix = "", decimals = 0 }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const duration = 1500; // ms
    const startTime = performance.now();
    
    const update = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutQuad = progress * (2 - progress);
      const current = start + easeOutQuad * (end - start);
      setCount(current);
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        setCount(end);
      }
    };
    
    requestAnimationFrame(update);
  }, [end]);

  return (
    <span>
      {prefix}
      {count.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
      {suffix}
    </span>
  );
}

// Sparkline Mini Trend Graph for KPI cards
function Sparkline({ data, color }) {
  const width = 100;
  const height = 30;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  
  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((val - min) / range) * height;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg width={width} height={height} style={{ overflow: 'visible' }}>
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

// Mock Data set dynamically filtered by District and Time
const dashboardData = {
  All: {
    childrenMonitored: 12450,
    anganwadis: 342,
    nutritionKits: 8920,
    growthScore: 94.2,
    highRisk: 245,
    aiAccuracy: 98.6,
    growthTrend: [
      { label: 'Jan', val: 78 }, { label: 'Feb', val: 82 }, { label: 'Mar', val: 80 },
      { label: 'Apr', val: 85 }, { label: 'May', val: 88 }, { label: 'Jun', val: 91 },
      { label: 'Jul', val: 94.2 }
    ],
    growthTrendWeek: [
      { label: 'Mon', val: 92 }, { label: 'Tue', val: 93 }, { label: 'Wed', val: 93 },
      { label: 'Thu', val: 94 }, { label: 'Fri', val: 94.2 }
    ],
    nutritionDist: [
      { label: 'Balangir', achieved: 3200, target: 4000 },
      { label: 'Kalahandi', achieved: 2800, target: 3500 },
      { label: 'Keonjhar', achieved: 2920, target: 3000 }
    ],
    bmiAnalysis: [
      { label: 'Severely Wasted', pct: 4.8, color: '#ef4444' },
      { label: 'Moderately Wasted', pct: 15.2, color: '#f97316' },
      { label: 'Normal BMI', pct: 80.0, color: '#10b981' }
    ],
    malnutritionHeatmap: [
      { district: 'Keonjhar', riskLevel: 'Medium', cases: 85, color: '#f97316' },
      { district: 'Balangir', riskLevel: 'High', cases: 110, color: '#ef4444' },
      { district: 'Kalahandi', riskLevel: 'High', cases: 98, color: '#ef4444' },
      { district: 'Cuttack', riskLevel: 'Low', cases: 20, color: '#10b981' },
      { district: 'Khordha', riskLevel: 'Low', cases: 15, color: '#10b981' }
    ],
    aiInsights: [
      { id: 1, type: 'critical', text: 'Balangir Center #4 requires replenishment of high-protein kits (stock below 15%).', action: 'Dispatch Inventory' },
      { id: 2, type: 'warning', text: 'Sudden BMI drop detected in 12 toddlers at Kalahandi Block A.', action: 'Schedule Field Visit' },
      { id: 3, type: 'info', text: 'AI Model predicts 18% improvement in overall regional growth score next quarter.', action: 'Read Forecast' }
    ]
  },
  Keonjhar: {
    childrenMonitored: 4120,
    anganwadis: 112,
    nutritionKits: 2920,
    growthScore: 95.8,
    highRisk: 62,
    aiAccuracy: 99.1,
    growthTrend: [
      { label: 'Jan', val: 80 }, { label: 'Feb', val: 83 }, { label: 'Mar', val: 85 },
      { label: 'Apr', val: 89 }, { label: 'May', val: 92 }, { label: 'Jun', val: 94 },
      { label: 'Jul', val: 95.8 }
    ],
    growthTrendWeek: [
      { label: 'Mon', val: 94 }, { label: 'Tue', val: 95 }, { label: 'Wed', val: 95 },
      { label: 'Thu', val: 95.4 }, { label: 'Fri', val: 95.8 }
    ],
    nutritionDist: [
      { label: 'Banspal', achieved: 1100, target: 1200 },
      { label: 'Champua', achieved: 950, target: 980 },
      { label: 'Ghatgaon', achieved: 870, target: 820 }
    ],
    bmiAnalysis: [
      { label: 'Severely Wasted', pct: 3.2, color: '#ef4444' },
      { label: 'Moderately Wasted', pct: 12.8, color: '#f97316' },
      { label: 'Normal BMI', pct: 84.0, color: '#10b981' }
    ],
    malnutritionHeatmap: [
      { district: 'Keonjhar Block A', riskLevel: 'Medium', cases: 28, color: '#f97316' },
      { district: 'Keonjhar Block B', riskLevel: 'Low', cases: 14, color: '#10b981' },
      { district: 'Keonjhar Block C', riskLevel: 'Medium', cases: 20, color: '#f97316' }
    ],
    aiInsights: [
      { id: 1, type: 'warning', text: 'Water sanitation advisory issued for Keonjhar Block C. Diarrhea outbreak risk elevated.', action: 'Verify Supplies' },
      { id: 2, type: 'info', text: 'Training compliance of Anganwadi Sevikas in Keonjhar reached 98.5%.', action: 'Reward Center' }
    ]
  },
  Balangir: {
    childrenMonitored: 4530,
    anganwadis: 125,
    nutritionKits: 3200,
    growthScore: 92.4,
    highRisk: 98,
    aiAccuracy: 98.2,
    growthTrend: [
      { label: 'Jan', val: 75 }, { label: 'Feb', val: 79 }, { label: 'Mar', val: 77 },
      { label: 'Apr', val: 82 }, { label: 'May', val: 85 }, { label: 'Jun', val: 89 },
      { label: 'Jul', val: 92.4 }
    ],
    growthTrendWeek: [
      { label: 'Mon', val: 90 }, { label: 'Tue', val: 91 }, { label: 'Wed', val: 91 },
      { label: 'Thu', val: 92 }, { label: 'Fri', val: 92.4 }
    ],
    nutritionDist: [
      { label: 'Patnagarh', achieved: 1200, target: 1500 },
      { label: 'Titlagarh', achieved: 1100, target: 1300 },
      { label: 'Kantabanji', achieved: 900, target: 1200 }
    ],
    bmiAnalysis: [
      { label: 'Severely Wasted', pct: 6.5, color: '#ef4444' },
      { label: 'Moderately Wasted', pct: 18.5, color: '#f97316' },
      { label: 'Normal BMI', pct: 75.0, color: '#10b981' }
    ],
    malnutritionHeatmap: [
      { district: 'Patnagarh', riskLevel: 'High', cases: 45, color: '#ef4444' },
      { district: 'Titlagarh', riskLevel: 'High', cases: 38, color: '#ef4444' },
      { district: 'Kantabanji', riskLevel: 'Medium', cases: 27, color: '#f97316' }
    ],
    aiInsights: [
      { id: 1, type: 'critical', text: 'Severe wasting cluster detected in Patnagarh. AI suggests nutritional double-dose.', action: 'Approve Protocol' },
      { id: 2, type: 'warning', text: 'Stock of Fortified Milk Powders will expire in 14 days at Titlagarh depot.', action: 'Re-route Batches' }
    ]
  },
  Kalahandi: {
    childrenMonitored: 3800,
    anganwadis: 105,
    nutritionKits: 2800,
    growthScore: 94.4,
    highRisk: 85,
    aiAccuracy: 98.5,
    growthTrend: [
      { label: 'Jan', val: 79 }, { label: 'Feb', val: 81 }, { label: 'Mar', val: 78 },
      { label: 'Apr', val: 84 }, { label: 'May', val: 87 }, { label: 'Jun', val: 90 },
      { label: 'Jul', val: 94.4 }
    ],
    growthTrendWeek: [
      { label: 'Mon', val: 93 }, { label: 'Tue', val: 93.5 }, { label: 'Wed', val: 94 },
      { label: 'Thu', val: 94.2 }, { label: 'Fri', val: 94.4 }
    ],
    nutritionDist: [
      { label: 'Bhawanipatna', achieved: 1000, target: 1200 },
      { label: 'Dharamgarh', achieved: 950, target: 1100 },
      { label: 'Junagarh', achieved: 850, target: 1200 }
    ],
    bmiAnalysis: [
      { label: 'Severely Wasted', pct: 5.1, color: '#ef4444' },
      { label: 'Moderately Wasted', pct: 14.9, color: '#f97316' },
      { label: 'Normal BMI', pct: 80.0, color: '#10b981' }
    ],
    malnutritionHeatmap: [
      { district: 'Bhawanipatna', riskLevel: 'High', cases: 35, color: '#ef4444' },
      { district: 'Dharamgarh', riskLevel: 'Medium', cases: 30, color: '#f97316' },
      { district: 'Junagarh', riskLevel: 'Medium', cases: 20, color: '#f97316' }
    ],
    aiInsights: [
      { id: 1, type: 'critical', text: 'Iron Folic Acid supplements deficient at Bhawanipatna block center.', action: 'Initiate Dispatch' },
      { id: 2, type: 'info', text: 'Growth progress in Junagarh has beaten the model predictions by +2.4%.', action: 'Analyze Cause' }
    ]
  }
};

// Activity Timeline Items
const timelineData = [
  { id: 1, time: '10 mins ago', type: 'vaccination', title: 'Toddler Vaccination Session Finished', desc: '14 children received measles booster dose at Keonjhar Center #3.', icon: Shield, color: '#10b981' },
  { id: 2, time: '1 hour ago', type: 'alert', title: 'Severe Wasting Flagged by AI', desc: 'Toddler Amit Roy (Kalahandi, 2.5 yrs) triggered health threshold alert.', icon: AlertTriangle, color: '#ef4444' },
  { id: 3, time: '3 hours ago', type: 'delivery', title: 'Nutrition Baskets Dispatched', desc: '150 supplemental kits arrived at Balangir District Center.', icon: Archive, color: '#f59e0b' },
  { id: 4, time: '5 hours ago', type: 'register', title: 'New Child Profile Registered', desc: 'Priya Mahakud (11 months) added to Keonjhar Block A.', icon: Baby, color: '#06b6d4' },
  { id: 5, time: '1 day ago', type: 'report', title: 'Sevika Capacity Training Report', desc: 'Monthly training module analytics compiled and uploaded to state portal.', icon: FileText, color: '#8b5cf6' }
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { locale, setLocale, t } = useLanguage();

  // Dashboard Core State
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [activeTimeframe, setActiveTimeframe] = useState('Month');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');

  // Interactive Widgets State
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, textKey: 'notification1', read: false, timeKey: 'time1h' },
    { id: 2, textKey: 'notification2', read: false, timeKey: 'time2h' },
    { id: 3, textKey: 'notification3', read: true, timeKey: 'time4h' }
  ]);
  const [toasts, setToasts] = useState([]);
  const [activeQuickAction, setActiveQuickAction] = useState(null);
  const [quickActionState, setQuickActionState] = useState({
    regName: '',
    regAge: '',
    regGender: 'Male',
    regSubmitting: false,
    nutChild: 'Amit Roy',
    nutStatus: 'Normal BMI',
    nutSubmitting: false,
    uploading: false,
    uploadProgress: 0,
    uploadFile: null,
    aiReportLoading: false,
    aiReportStep: 0,
    aiReportResult: null,
    visitCenter: 'Balangir Center #4',
    visitDate: '',
    visitTimeSlot: '10:00 AM - 12:00 PM',
    visitSubmitting: false,
    exportFormat: 'PDF',
    exportRange: 'Last 30 Days',
    exporting: false,

    // Smart Search
    searchVal: '',
    searchType: 'All',
    searchRes: [],

    // AI Health Assessment
    assessAge: 24,
    assessHeight: 82,
    assessWeight: 11.2,
    assessStatus: 'Healthy',
    assessLoading: false,
    assessResult: null,

    // Scan Growth Report
    scanning: false,
    scanProgress: 0,
    scanResult: null,

    // View High-Risk Children
    highRiskChildren: [
      { id: 'C091', name: 'Amit Roy', age: '18m', weight: '7.8kg', deviation: '-2.4 SD', status: 'Critical', actionTaken: false },
      { id: 'C092', name: 'Rashmi Nag', age: '22m', weight: '8.1kg', deviation: '-2.1 SD', status: 'Underweight', actionTaken: false },
      { id: 'C093', name: 'Jyoti Sahu', age: '30m', weight: '10.2kg', deviation: '-2.8 SD', status: 'Severe Wasting', actionTaken: false },
      { id: 'C094', name: 'Subhash Patra', age: '14m', weight: '6.4kg', deviation: '-3.1 SD', status: 'Extreme Malnutrition', actionTaken: false }
    ],

    // Nutrition Basket allocation
    basketMilk: 120,
    basketProtein: 80,
    basketVitamins: 200,
    basketSachets: 150,
    basketSubmitting: false,

    // Vaccination tracker
    vaccinations: [
      { id: 'V01', name: 'BCG (Tuberculosis)', compliance: '98%', status: 'Fully Supplied' },
      { id: 'V02', name: 'OPV (Polio Oral)', compliance: '96%', status: 'Fully Supplied' },
      { id: 'V03', name: 'DPT (Diphtheria, Pertussis, Tetanus)', compliance: '94%', status: 'Replenishing' },
      { id: 'V04', name: 'Measles (MR-1)', compliance: '91%', status: 'Low Stock' },
      { id: 'V05', name: 'Vitamin A Dose-1', compliance: '95%', status: 'Fully Supplied' }
    ]
  });
  
  // Language switcher state & refs
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langDropdownRef = useRef(null);

  // Close language dropdown on outside clicks or Escape press
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target)) {
        setIsLangOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsLangOpen(false);
      }
    };
    if (isLangOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLangOpen]);

  // Custom interactive click ripple effect tracker
  const [ripples, setRipples] = useState([]);
  const addRipple = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  };

  // AI Assistant Floating Dialog State
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [aiHistory, setAiHistory] = useState([
    { sender: 'ai', textKey: 'aiInitialGreeting' }
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Today's Task Manager State
  const [tasks, setTasks] = useState([
    { id: 1, textKey: 'task1', priorityKey: 'high', completed: false },
    { id: 2, textKey: 'task2', priorityKey: 'medium', completed: true },
    { id: 3, textKey: 'task3', priorityKey: 'low', completed: false }
  ]);
  const [newTaskText, setNewTaskText] = useState('');
  
  // Gamification Streak & Achievements
  const [userStreak, setUserStreak] = useState(5);
  const [dailyGoalCompleted, setDailyGoalCompleted] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  // Graph custom Zoom
  const [zoomLevel, setZoomLevel] = useState(1);

  // Live Date/Clock ticking
  const [timeStr, setTimeStr] = useState('');
  const [dateStr, setDateStr] = useState('');
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setDateStr(now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }));
      
      const hr = now.getHours();
      if (hr < 12) setGreeting('Good Morning');
      else if (hr < 17) setGreeting('Good Afternoon');
      else setGreeting('Good Evening');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // District filter transition simulation (displays loading skeletons)
  const selectDistrictWithDelay = (dist) => {
    setLoading(true);
    setSelectedDistrict(dist);
    setTimeout(() => {
      setLoading(false);
      triggerToast(t('toastDistrictFiltered', { district: dist === 'All' ? t('allDistricts') : dist }));
    }, 450);
  };

  const triggerToast = (msg) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, msg }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Search suggestions database translation mapping
  const suggestionsDB = [
    { type: 'Child', name: 'Amit Roy', details: 'Kalahandi Block A • Underweight' },
    { type: 'Child', name: 'Priya Mahakud', details: 'Keonjhar Center #3 • Normal' },
    { type: 'Anganwadi', name: 'Balangir Center #4', details: 'Baskets delivery low' },
    { type: 'Report', name: 'Q2 Nutrition Forecast', details: 'AI predicted health improvement' },
    { type: 'Task', name: 'Sevika Training Log', details: '98% Sevikas completed module' }
  ];

  const getSuggestionTranslation = (item) => {
    const nameMap = {
      'Amit Roy': t('sugAmitRoy'),
      'Priya Mahakud': t('sugPriyaMahakud'),
      'Balangir Center #4': t('sugBalangirCenter'),
      'Q2 Nutrition Forecast': t('sugQ2Forecast'),
      'Sevika Training Log': t('sugSevikaTraining')
    };
    const detailsMap = {
      'Kalahandi Block A • Underweight': t('sugAmitRoyDetails'),
      'Keonjhar Center #3 • Normal': t('sugPriyaMahakudDetails'),
      'Baskets delivery low': t('sugBalangirCenterDetails'),
      'AI predicted health improvement': t('sugQ2ForecastDetails'),
      '98% Sevikas completed module': t('sugSevikaTrainingDetails')
    };
    return {
      type: t(item.type.toLowerCase()),
      name: nameMap[item.name] || item.name,
      details: detailsMap[item.details] || item.details
    };
  };

  const searchFilteredSuggestions = suggestionsDB.filter(
    (item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
              item.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Chatbot logic for AI widget
  const handleAiSend = () => {
    if (!aiMessage.trim()) return;
    const userMsg = aiMessage;
    setAiHistory((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setAiMessage('');
    setIsAiTyping(true);

    setTimeout(() => {
      let reply = t('aiDefaultResponse');
      const lower = userMsg.toLowerCase();
      if (lower.includes('growth') || lower.includes('trend')) {
        reply = t('aiGrowthResponse', { district: selectedDistrict === 'All' ? t('allDistricts') : selectedDistrict });
      } else if (lower.includes('risk') || lower.includes('malnutrition')) {
        reply = t('aiRiskResponse', { district: selectedDistrict === 'All' ? t('allDistricts') : selectedDistrict, highRisk: dashboardData[selectedDistrict].highRisk });
      } else if (lower.includes('balangir')) {
        reply = t('aiBalangirResponse');
      } else if (lower.includes('kit') || lower.includes('basket')) {
        reply = t('aiKitResponse', { kits: dashboardData[selectedDistrict].nutritionKits });
      }
      
      setAiHistory((prev) => [...prev, { sender: 'ai', text: reply }]);
      setIsAiTyping(false);
      triggerToast("AI response generated");
    }, 1200);
  };

  // Task list management
  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    const newlyCompleted = tasks.find(t => t.id === id && !t.completed);
    if (newlyCompleted) {
      triggerToast("Task completed! +20 XP");
      const remaining = tasks.filter(t => t.id !== id && !t.completed);
      if (remaining.length === 0) {
        setDailyGoalCompleted(true);
        setShowCelebration(true);
        setUserStreak(prev => prev + 1);
        setTimeout(() => setShowCelebration(false), 3000);
      }
    }
  };

  const addTask = () => {
    if (!newTaskText.trim()) return;
    const newTask = {
      id: Date.now(),
      text: newTaskText,
      priority: 'Medium',
      completed: false
    };
    setTasks([...tasks, newTask]);
    setNewTaskText('');
    triggerToast("New task registered");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
    triggerToast("Task deleted");
  };

  const triggerExport = (chartName) => {
    triggerToast(`Exporting ${chartName} as PNG...`);
    const link = document.createElement('a');
    link.download = `${chartName.toLowerCase().replace(/ /g, '_')}_data.json`;
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify({ chart: chartName, district: selectedDistrict, timestamp: new Date().toISOString() })
    )}`;
    link.href = jsonString;
    link.click();
  };

  // Sidebar dynamic label keys mapper
  const getSidebarKey = (name) => {
    const map = {
      'Dashboard': 'dashboard',
      'Anganwadi Centers': 'anganwadiCenters',
      'Children': 'children',
      'Pregnant Women': 'pregnantWomen',
      'Nutrition Basket': 'nutritionBasket',
      'AI Insights': 'aiInsights',
      'Growth Monitoring': 'growthMonitoring',
      'Inventory': 'inventory',
      'Reports': 'reports',
      'Community': 'community',
      'Settings': 'settings'
    };
    return map[name] || name;
  };

  // Activity timeline dynamic map
  const getTimelineTranslation = (item) => {
    const titleMap = {
      'Toddler Vaccination Session Finished': t('toddlerVaccination'),
      'Severe Wasting Flagged by AI': t('severeWastingFlagged'),
      'Nutrition Baskets Dispatched': t('basketsDispatched'),
      'New Child Profile Registered': t('newChildRegistered'),
      'Sevika Capacity Training Report': t('capacityTrainingReport')
    };
    const descMap = {
      '14 children received measles booster dose at Keonjhar Center #3.': t('vaccinationDesc'),
      'Toddler Amit Roy (Kalahandi, 2.5 yrs) triggered health threshold alert.': t('wastingDesc'),
      '150 supplemental kits arrived at Balangir District Center.': t('basketsDesc'),
      'Priya Mahakud (11 months) added to Keonjhar Block A.': t('childDesc'),
      'Monthly training module analytics compiled and uploaded to state portal.': t('trainingDesc')
    };
    const timeMap = {
      '10 mins ago': t('time10m'),
      '1 hour ago': t('time1h'),
      '3 hours ago': t('time3h'),
      '5 hours ago': t('time5h'),
      '1 day ago': t('time1d')
    };
    return {
      ...item,
      title: titleMap[item.title] || item.title,
      desc: descMap[item.desc] || item.desc,
      time: timeMap[item.time] || item.time
    };
  };

  // AI recommendations dynamic map
  const getInsightTranslation = (insight) => {
    const textMap = {
      'Balangir Center #4 requires replenishment of high-protein kits (stock below 15%).': t('aiInsightAll1'),
      'Sudden BMI drop detected in 12 toddlers at Kalahandi Block A.': t('aiInsightAll2'),
      'AI Model predicts 18% improvement in overall regional growth score next quarter.': t('aiInsightAll3'),
      'Water sanitation advisory issued for Keonjhar Block C. Diarrhea outbreak risk elevated.': t('aiInsightKeonjhar1'),
      'Training compliance of Anganwadi Sevikas in Keonjhar reached 98.5%.': t('aiInsightKeonjhar2'),
      'Severe wasting cluster detected in Patnagarh. AI suggests nutritional double-dose.': t('aiInsightBalangir1'),
      'Stock of Fortified Milk Powders will expire in 14 days at Titlagarh depot.': t('aiInsightBalangir2'),
      'Iron Folic Acid supplements deficient at Bhawanipatna block center.': t('aiInsightKalahandi1'),
      'Growth progress in Junagarh has beaten the model predictions by +2.4%.': t('aiInsightKalahandi2')
    };
    const actionMap = {
      'Dispatch Inventory': t('actionDispatch'),
      'Schedule Field Visit': t('actionSchedule'),
      'Read Forecast': t('actionRead'),
      'Verify Supplies': t('actionVerify'),
      'Reward Center': t('actionReward'),
      'Approve Protocol': t('actionApprove'),
      'Re-route Batches': t('actionReroute'),
      'Initiate Dispatch': t('actionInitiate'),
      'Analyze Cause': t('actionAnalyze')
    };
    return {
      ...insight,
      text: textMap[insight.text] || insight.text,
      action: actionMap[insight.action] || insight.action
    };
  };

  const renderInteractiveMap = () => {
    const districts = [
      { id: 'Keonjhar', path: 'M 160 50 L 220 70 L 210 110 L 170 120 L 140 90 Z', label: 'Keonjhar', cases: 85, color: '#f97316' },
      { id: 'Balangir', path: 'M 60 120 L 110 110 L 120 150 L 80 170 L 50 140 Z', label: 'Balangir', cases: 110, color: '#ef4444' },
      { id: 'Kalahandi', path: 'M 70 180 L 120 160 L 140 210 L 90 230 L 60 200 Z', label: 'Kalahandi', cases: 98, color: '#ef4444' },
      { id: 'Cuttack', path: 'M 180 130 L 230 120 L 240 160 L 190 170 L 170 150 Z', label: 'Cuttack', cases: 20, color: '#10b981' },
      { id: 'Khordha', path: 'M 180 180 L 210 170 L 220 200 L 170 210 L 160 190 Z', label: 'Khordha', cases: 15, color: '#10b981' }
    ];

    return (
      <div className="db-flex db-flex-col db-items-center db-justify-center" style={{ padding: 16 }}>
        <svg viewBox="0 0 300 250" style={{ width: '100%', maxWidth: 300, overflow: 'visible', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.1))' }}>
          {districts.map((d) => {
            const isSelected = selectedDistrict === d.id;
            return (
              <g key={d.id} style={{ cursor: 'pointer' }} onClick={() => selectDistrictWithDelay(d.id)}>
                <path
                  d={d.path}
                  fill={isSelected ? `${d.color}33` : 'rgba(148, 163, 184, 0.08)'}
                  stroke={isSelected ? d.color : 'var(--border-medium)'}
                  strokeWidth={isSelected ? '2.5' : '1.5'}
                  className="db-map-district"
                  style={{ transition: 'all 0.3s' }}
                />
                <circle
                  cx={d.id === 'Keonjhar' ? 180 : d.id === 'Balangir' ? 85 : d.id === 'Kalahandi' ? 100 : d.id === 'Cuttack' ? 200 : 190}
                  cy={d.id === 'Keonjhar' ? 80 : d.id === 'Balangir' ? 135 : d.id === 'Kalahandi' ? 195 : d.id === 'Cuttack' ? 145 : 190}
                  r="5"
                  fill={d.color}
                />
              </g>
            );
          })}
        </svg>
        <div className="db-flex db-gap-4 db-justify-center db-items-center" style={{ marginTop: 16, flexWrap: 'wrap' }}>
          <div className="db-flex db-items-center db-gap-2">
            <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#ef4444' }} />
            <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{t('highRisk')}</span>
          </div>
          <div className="db-flex db-items-center db-gap-2">
            <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#f97316' }} />
            <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{t('mediumRisk')}</span>
          </div>
          <div className="db-flex db-items-center db-gap-2">
            <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#10b981' }} />
            <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{t('lowRisk')}</span>
          </div>
        </div>
      </div>
    );
  };

  const renderGrowthTrendChart = () => {
    const data = activeTimeframe === 'Month' ? dashboardData[selectedDistrict].growthTrend : dashboardData[selectedDistrict].growthTrendWeek;
    const vals = data.map(d => d.val);
    const min = Math.min(...vals) - 2;
    const max = Math.max(...vals) + 2;
    const range = max - min;
    const height = 180;
    const width = 450;
    
    const points = data.map((d, i) => {
      const x = 40 + (i / (data.length - 1)) * (width - 60);
      const y = height - 30 - ((d.val - min) / range) * (height - 60);
      return { x, y, val: d.val, label: d.label };
    });

    const pathD = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;
    const areaD = `${pathD} L ${points[points.length - 1].x},${height - 30} L ${points[0].x},${height - 30} Z`;

    return (
      <div style={{ position: 'relative', width: '100%', height: 200, transform: `scale(${zoomLevel})`, transformOrigin: 'top left', transition: 'transform 0.2s' }}>
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: '100%', overflow: 'visible' }}>
          <defs>
            <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <line x1="30" y1="30" x2={width - 20} y2="30" stroke="var(--border-light)" strokeDasharray="3 3" />
          <line x1="30" y1="75" x2={width - 20} y2="75" stroke="var(--border-light)" strokeDasharray="3 3" />
          <line x1="30" y1="120" x2={width - 20} y2="120" stroke="var(--border-light)" strokeDasharray="3 3" />
          <line x1="30" y1="150" x2={width - 20} y2="150" stroke="var(--border-medium)" />

          <path d={areaD} fill="url(#growthGrad)" />
          <path d={pathD} fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />

          {points.map((p, i) => (
            <g key={i} className="group/dot" style={{ cursor: 'pointer' }}>
              <circle cx={p.x} cy={p.y} r="4" fill="var(--bg-card)" stroke="#10b981" strokeWidth="2.5" />
              <text x={p.x} y={height - 10} fill="var(--text-secondary)" fontSize="9" textAnchor="middle" fontWeight="600">{p.label}</text>
              <g className="db-hidden group-hover/dot:db-block">
                <rect x={p.x - 22} y={p.y - 28} width="44" height="20" rx="4" fill="var(--bg-secondary)" stroke="var(--border-light)" strokeWidth="1" />
                <text x={p.x} y={p.y - 15} fill="var(--text-primary)" fontSize="9" fontWeight="bold" textAnchor="middle">{p.val}%</text>
              </g>
            </g>
          ))}
        </svg>
      </div>
    );
  };

  const renderNutritionDistChart = () => {
    const data = dashboardData[selectedDistrict].nutritionDist;
    const maxVal = Math.max(...data.map(d => d.target)) * 1.1;
    const height = 180;
    const width = 450;
    const barWidth = 28;

    return (
      <div style={{ position: 'relative', width: '100%', height: 200 }}>
        <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: '100%', overflow: 'visible' }}>
          <line x1="30" y1="30" x2={width - 20} y2="30" stroke="var(--border-light)" strokeDasharray="3 3" />
          <line x1="30" y1="85" x2={width - 20} y2="85" stroke="var(--border-light)" strokeDasharray="3 3" />
          <line x1="30" y1="140" x2={width - 20} y2="140" stroke="var(--border-medium)" />

          {data.map((d, i) => {
            const x = 50 + i * (width - 80) / data.length;
            const targetH = (d.target / maxVal) * (height - 60);
            const achievedH = (d.achieved / maxVal) * (height - 60);

            return (
              <g key={i} className="group/bar" style={{ cursor: 'pointer' }}>
                <rect
                  x={x}
                  y={140 - targetH}
                  width={barWidth}
                  height={targetH}
                  fill="rgba(148, 163, 184, 0.08)"
                  rx="4"
                />
                <rect
                  x={x}
                  y={140 - achievedH}
                  width={barWidth}
                  height={achievedH}
                  fill="url(#achievedGrad)"
                  rx="4"
                />
                <text x={x + barWidth / 2} y="156" fill="var(--text-secondary)" fontSize="9" textAnchor="middle" fontWeight="600">{d.label}</text>
              </g>
            );
          })}
          <defs>
            <linearGradient id="achievedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  };

  const renderBmiAnalysisChart = () => {
    const data = dashboardData[selectedDistrict].bmiAnalysis;
    let accum = 0;
    
    return (
      <div className="db-flex db-flex-col db-items-center db-justify-center" style={{ padding: 16 }}>
        <div className="db-relative" style={{ width: 150, height: 150 }}>
          <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
            {data.map((d, i) => {
              const r = 38;
              const circ = 2 * Math.PI * r;
              const offset = circ - (d.pct / 100) * circ;
              const rot = (accum / 100) * 360 - 90;
              accum += d.pct;
              
              return (
                <circle
                  key={i}
                  cx="50"
                  cy="50"
                  r={r}
                  fill="transparent"
                  stroke={d.color}
                  strokeWidth="8"
                  strokeDasharray={circ}
                  strokeDashoffset={offset}
                  transform={`rotate(${rot} 50 50)`}
                  style={{ transition: 'all 0.5s' }}
                />
              );
            })}
          </svg>
          <div className="db-absolute" style={{ inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 9, color: 'var(--text-muted)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t('healthIndex')}</span>
            <span style={{ fontSize: 20, fontWeight: 900, color: 'var(--text-primary)' }}>
              {dashboardData[selectedDistrict].growthScore}%
            </span>
          </div>
        </div>
        <div className="db-w-full" style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {data.map((d, i) => (
            <div key={i} className="db-flex db-justify-between db-items-center" style={{ background: 'rgba(148,163,184,0.05)', padding: '6px 12px', borderRadius: 8, border: '1px solid var(--border-light)', fontSize: 11 }}>
              <div className="db-flex db-items-center db-gap-2">
                <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: d.color }} />
                <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{t(d.label.toLowerCase().replace(/ /g, '')) || d.label}</span>
              </div>
              <span style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>{d.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderMalnutritionHeatmap = () => {
    const data = dashboardData.All.malnutritionHeatmap; 
    return (
      <div className="db-grid-3col" style={{ gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, margin: 0, padding: 8 }}>
        {data.map((item, idx) => (
          <div
            key={idx}
            className="db-flex db-flex-col"
            style={{
              padding: 10,
              borderRadius: 12,
              border: `1px solid ${item.color}33`,
              backgroundColor: `${item.color}08`,
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <span style={{ fontSize: 11, fontWeight: 'bold', color: 'var(--text-primary)' }}>{item.district}</span>
            <span style={{ fontSize: 8, textTransform: 'uppercase', color: 'var(--text-secondary)', marginTop: 2 }}>{t(item.riskLevel.toLowerCase()) || item.riskLevel}</span>
            <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', marginTop: 6 }}>{item.cases}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={`db-container ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      
      {/* ── BACKGROUND GRADIENT MESH & PARTICLES ── */}
      <div className="gradient-mesh">
        <div className="gradient-mesh-sphere gradient-mesh-sphere-1" />
        <div className="gradient-mesh-sphere gradient-mesh-sphere-2" />
        <div className="gradient-mesh-sphere gradient-mesh-sphere-3" />
      </div>

      {/* ── TOAST NOTIFICATIONS CONTAINER ── */}
      <div style={{ position: 'fixed', top: 16, right: 16, zIndex: 999, display: 'flex', flexDirection: 'column', gap: 8, pointerEvents: 'none' }}>
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.9 }}
              className="db-flex db-items-center db-gap-3"
              style={{
                backgroundColor: 'var(--bg-glass-heavy)',
                border: '1px solid var(--border-medium)',
                boxShadow: 'var(--shadow-dashboard)',
                color: 'var(--text-primary)',
                padding: '12px 18px',
                borderRadius: 12,
                backdropFilter: 'blur(10px)',
                pointerEvents: 'auto'
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--sidebar-active-text)' }} />
              <span style={{ fontSize: 11, fontWeight: 600 }}>{t.msg}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* ── 1. COLLAPSIBLE LEFT SIDEBAR ── */}
      <motion.aside
        animate={{ width: isSidebarExpanded ? 240 : 80 }}
        transition={{ duration: 0.3 }}
        className="db-sidebar"
      >
        <div>
          <div className="db-flex db-items-center db-justify-between db-gap-3" style={{ marginBottom: 24, padding: '0 8px' }}>
            <div className="db-flex db-items-center db-gap-2.5" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
              <div className="db-brand-logo">N</div>
              {isSidebarExpanded && (
                <span className="db-brand-text">NutriNova</span>
              )}
            </div>

            {isSidebarExpanded && (
              <button
                onClick={() => setIsSidebarExpanded(false)}
                className="db-action-btn"
                style={{ padding: 4 }}
              >
                <ChevronLeft size={14} />
              </button>
            )}
            {!isSidebarExpanded && (
              <button
                onClick={() => setIsSidebarExpanded(true)}
                className="db-action-btn"
                style={{ padding: 4, margin: '0 auto' }}
              >
                <ChevronRight size={14} />
              </button>
            )}
          </div>

          <nav className="db-nav-list">
            {[
              { name: 'Dashboard', icon: LayoutDashboard },
              { name: 'Anganwadi Centers', icon: Shield },
              { name: 'Children', icon: Baby },
              { name: 'Pregnant Women', icon: Heart },
              { name: 'Nutrition Basket', icon: Archive },
              { name: 'AI Insights', icon: BrainCircuit },
              { name: 'Growth Monitoring', icon: LineChart },
              { name: 'Inventory', icon: FileText },
              { name: 'Reports', icon: FileText },
              { name: 'Community', icon: Users },
              { name: 'Settings', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.name;
              
              return (
                <div key={item.name} className="tooltip-container db-w-full">
                  <button
                    onClick={(e) => {
                      addRipple(e);
                      setActiveTab(item.name);
                      triggerToast(t('toastLanguageChanged', { lang: t(getSidebarKey(item.name)) }));
                    }}
                    className={`db-nav-btn ${isActive ? 'active' : ''}`}
                  >
                    {ripples.map((rip) => (
                      <span
                        key={rip.id}
                        className="ripple-effect"
                        style={{ left: rip.x, top: rip.y }}
                      />
                    ))}

                    <Icon size={16} style={{ flexShrink: 0 }} />
                    
                    {isSidebarExpanded && (
                      <span className="db-truncate">{t(getSidebarKey(item.name))}</span>
                    )}

                    {isActive && isSidebarExpanded && (
                      <span className="db-nav-active-dot" />
                    )}
                  </button>

                  {!isSidebarExpanded && (
                    <span className="tooltip-text">{t(getSidebarKey(item.name))}</span>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: 16, paddingLeft: 8, paddingRight: 8 }}>
          <div className="db-flex db-items-center db-gap-3">
            <div className="db-brand-logo" style={{ background: 'rgba(148, 163, 184, 0.2)', color: 'var(--text-secondary)' }}>
              NO
            </div>
            {isSidebarExpanded && (
              <div className="db-flex db-flex-col db-truncate">
                <span style={{ fontSize: 11, fontWeight: 'bold', color: 'var(--text-light)' }}>{t('nutritionOfficer')}</span>
                <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>{t('stateAdmin')}</span>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* ── MAIN DASHBOARD VIEW PANE ── */}
      <main className="db-main dashboard-scroll">
        
        {/* ── 2. TOP NAVIGATION BAR ── */}
        <header className="db-header" style={{ zIndex: 90 }}>
          <div className="db-search-container">
            <div className="db-search-icon">
              <Search size={14} />
            </div>
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              value={searchQuery}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="db-search-input"
            />
            <AnimatePresence>
              {showSuggestions && searchQuery && (
                <div className="db-search-suggestions">
                  {searchFilteredSuggestions.length > 0 ? (
                    searchFilteredSuggestions.map((item, idx) => {
                      const ts = getSuggestionTranslation(item);
                      return (
                        <div
                          key={idx}
                          onClick={() => {
                            setSearchQuery(item.name);
                            triggerToast(`Selected: ${ts.name}`);
                          }}
                          className="db-suggestion-item"
                        >
                          <div>
                            <p style={{ margin: 0, fontWeight: 'bold', color: 'var(--text-primary)' }}>{ts.name}</p>
                            <p style={{ margin: 0, fontSize: 9, color: 'var(--text-muted)' }}>{ts.details}</p>
                          </div>
                          <span className="db-suggestion-type">{ts.type}</span>
                        </div>
                      );
                    })
                  ) : (
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', margin: '10px 0' }}>No matching records found.</p>
                  )}
                </div>
              )}
            </AnimatePresence>
          </div>

          <div className="db-action-btn-group">
            <div className="db-flex db-flex-col text-right">
              <span style={{ fontSize: 9, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{dateStr}</span>
              <span style={{ fontSize: 11, fontFamily: 'monospace', fontWeight: 'bold', color: 'var(--text-primary)', marginTop: 2 }}>{timeStr}</span>
            </div>

            <div style={{ height: 16, width: 1, backgroundColor: 'var(--border-light)' }} />

            {/* CLICK-TO-TOGGLE LANGUAGE DROPDOWN */}
            <div className="db-relative" ref={langDropdownRef}>
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="db-action-btn"
                style={{ gap: 4, fontSize: 11, fontWeight: 'bold', position: 'relative' }}
              >
                <Globe size={13} />
                <span>{locale.toUpperCase()}</span>
              </button>

              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="db-absolute db-dropdown-pane"
                    style={{ width: 160, right: 0, top: 'calc(100% + 12px)', padding: 6, zIndex: 100 }}
                  >
                    {[
                      { code: 'en', label: 'English (EN)' },
                      { code: 'hi', label: 'Hindi (हिंदी)' },
                      { code: 'od', label: 'Odia (ଓଡ଼ିଆ)' }
                    ].map((lang) => {
                      const isSelected = locale === lang.code;
                      return (
                        <div
                          key={lang.code}
                          onClick={() => {
                            setLocale(lang.code);
                            setIsLangOpen(false);
                            triggerToast(t('toastLanguageChanged', { lang: lang.label }));
                          }}
                          className={`db-suggestion-item ${isSelected ? 'active' : ''}`}
                          style={{
                            padding: 8,
                            cursor: 'pointer',
                            borderRadius: 8,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            background: isSelected ? 'var(--sidebar-active-bg)' : 'transparent',
                            color: isSelected ? 'var(--sidebar-active-text)' : 'var(--text-primary)',
                            fontWeight: isSelected ? 'bold' : 'normal'
                          }}
                        >
                          <span>{lang.label}</span>
                          {isSelected && <Check size={14} style={{ color: 'var(--sidebar-active-text)' }} />}
                        </div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => {
                setIsDarkMode(!isDarkMode);
                triggerToast(`Theme switched to ${!isDarkMode ? 'Dark' : 'Light'} Mode`);
              }}
              className="db-action-btn"
            >
              {isDarkMode ? <Sun size={13} style={{ color: '#f59e0b' }} /> : <Moon size={13} style={{ color: '#4f46e5' }} />}
            </button>

            <div className="db-relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="db-action-btn"
              >
                <Bell size={13} />
                {notifications.some((n) => !n.read) && (
                  <span className="glow-dot" style={{ position: 'absolute', top: 2, right: 2, width: 6, height: 6 }} />
                )}
              </button>
              <AnimatePresence>
                {notificationsOpen && (
                  <div className="db-dropdown-pane">
                    <div className="db-flex db-justify-between db-items-center" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: 8, marginBottom: 8 }}>
                      <span style={{ fontWeight: 'bold', color: 'var(--text-light)' }}>{t('notifications')}</span>
                      <button
                        onClick={() => {
                          setNotifications(notifications.map(n => ({ ...n, read: true })));
                          triggerToast("All marked as read");
                        }}
                        style={{ background: 'transparent', border: 'none', color: 'var(--sidebar-active-text)', fontSize: 10, fontWeight: 600, cursor: 'pointer' }}
                      >
                        {t('markAllRead')}
                      </button>
                    </div>
                    <div style={{ maxHeight: 180, overflowY: 'auto' }}>
                      {notifications.map((n) => (
                        <div key={n.id} className={`db-notify-item ${n.read ? '' : 'unread'}`}>
                          <p style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 500 }}>{t(n.textKey)}</p>
                          <span style={{ fontSize: 8, color: 'var(--text-muted)' }}>{t(n.timeKey)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>

            <div className="db-relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="db-flex db-items-center"
                style={{ gap: 6, padding: '4px 10px', background: 'rgba(148,163,184,0.05)', border: '1px solid var(--border-light)', borderRadius: 10, cursor: 'pointer' }}
              >
                <div className="db-brand-logo" style={{ width: 18, height: 18, fontSize: 10, borderRadius: 6 }}>U</div>
                <span style={{ fontSize: 11, fontWeight: 'bold', color: 'var(--text-secondary)' }}>U. Officer</span>
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <div className="db-dropdown-pane" style={{ width: 200 }}>
                    <div className="db-brand-logo" style={{ width: 36, height: 36, fontSize: 16, borderRadius: '50%', margin: '0 auto 8px auto' }}>U</div>
                    <p style={{ margin: 0, fontWeight: 'bold', color: 'var(--text-light)', textAlign: 'center' }}>{t('nutritionOfficer')}</p>
                    <p style={{ margin: '2px 0 12px 0', fontSize: 9, color: 'var(--text-muted)', textAlign: 'center' }}>{t('stateAdmin')}</p>
                    <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: 8 }} className="db-flex db-flex-col db-gap-1">
                      <div className="db-suggestion-item" style={{ padding: 6 }} onClick={() => triggerToast("View Profile settings")}>{t('profileSettings')}</div>
                      <div className="db-suggestion-item" style={{ padding: 6, color: '#ef4444' }} onClick={() => triggerToast("Logging out...")}>{t('logOut')}</div>
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* ── 3. DYNAMIC HERO SECTION ── */}
        <section className="db-hero">
          <span className="db-hero-badge">{t('systemLive')}</span>
          <h1 className="db-hero-title">
            {t(greeting === 'Good Morning' ? 'goodMorning' : greeting === 'Good Afternoon' ? 'goodAfternoon' : 'goodEvening')}, {t('nutritionOfficer')} 👋
          </h1>
          <p className="db-hero-desc">
            {t('heroDesc', { anganwadis: dashboardData[selectedDistrict].anganwadis, selectedDistrict: selectedDistrict === 'All' ? t('allDistricts') : selectedDistrict })}
          </p>

          <div className="db-flex db-flex-wrap db-items-center db-gap-3" style={{ marginTop: 24 }}>
            <span style={{ fontSize: 12, fontWeight: 'bold', color: 'var(--text-secondary)' }}>{t('filters')}:</span>
            {['All', 'Keonjhar', 'Balangir', 'Kalahandi'].map((dist) => (
              <button
                key={dist}
                onClick={() => selectDistrictWithDelay(dist)}
                className="db-quick-action-btn"
                style={{
                  padding: '6px 12px',
                  borderRadius: 16,
                  border: selectedDistrict === dist ? '1px solid var(--sidebar-active-text)' : '1px solid var(--border-light)',
                  backgroundColor: selectedDistrict === dist ? 'var(--sidebar-active-bg)' : 'transparent',
                  color: selectedDistrict === dist ? 'var(--sidebar-active-text)' : 'var(--text-secondary)'
                }}
              >
                {dist === 'All' ? t('allDistricts') : dist}
              </button>
            ))}

            <div style={{ height: 16, width: 1, backgroundColor: 'var(--border-light)' }} />

            {['Week', 'Month', 'Year'].map((time) => (
              <button
                key={time}
                onClick={() => {
                  setActiveTimeframe(time);
                  triggerToast(`Timeline timeframe set to: ${time}`);
                }}
                className="db-quick-action-btn"
                style={{
                  padding: '6px 12px',
                  borderRadius: 16,
                  border: activeTimeframe === time ? '1px solid #3b82f6' : '1px solid var(--border-light)',
                  backgroundColor: activeTimeframe === time ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                  color: activeTimeframe === time ? '#3b82f6' : 'var(--text-secondary)'
                }}
              >
                {t(time.toLowerCase())}
              </button>
            ))}
          </div>
        </section>

        {/* ── 4. KPI CARDS GRID ── */}
        <section className="db-kpi-grid">
          {[
            { label: 'childrenMonitored', val: dashboardData[selectedDistrict].childrenMonitored, change: '+12.4%', color: '#10b981', sparkData: [70, 75, 74, 82, 85, 91] },
            { label: 'activeAnganwadis', val: dashboardData[selectedDistrict].anganwadis, change: '+4.2%', color: '#3b82f6', sparkData: [320, 322, 330, 335, 339, 342] },
            { label: 'kitsDelivered', val: dashboardData[selectedDistrict].nutritionKits, change: '+18.1%', color: '#f59e0b', sparkData: [600, 680, 710, 790, 840, 892] },
            { label: 'growthScore', val: dashboardData[selectedDistrict].growthScore, change: '+2.1%', color: '#06b6d4', suffix: '%', sparkData: [92.0, 92.5, 93.1, 93.8, 94.0, 94.2] },
            { label: 'highRiskToddlers', val: dashboardData[selectedDistrict].highRisk, change: '-8.5%', color: '#ef4444', suffix: '', sparkData: [290, 275, 268, 255, 250, 245] },
            { label: 'aiAccuracy', val: dashboardData[selectedDistrict].aiAccuracy, change: '+0.4%', color: '#8b5cf6', suffix: '%', sparkData: [98.1, 98.2, 98.4, 98.5, 98.5, 98.6] }
          ].map((card) => (
            <div
              key={card.label}
              className="db-card db-kpi-card"
              style={{ borderLeft: `3px solid ${card.color}` }}
            >
              <div>
                <span className="db-kpi-label">{t(card.label)}</span>
                <h3 className="db-kpi-val">
                  <CountUp end={card.val} suffix={card.suffix || ""} />
                </h3>
              </div>
              <div className="db-flex db-items-center db-justify-between" style={{ marginTop: 8 }}>
                <span className="db-kpi-change" style={{ color: card.color }}>
                  {card.change}
                </span>
                <Sparkline data={card.sparkData} color={card.color} />
              </div>
            </div>
          ))}
        </section>

        {/* ── 5. INTERACTIVE ANALYTICS & SMART MAP GRID ── */}
        <section className="db-grid-2x1">
          <div className="db-card db-flex db-flex-col db-justify-between">
            <div className="db-card-header">
              <div>
                <h2 className="db-card-title">{t('childGrowthTrend')}</h2>
                <p className="db-card-subtitle">{t('realtimeBmi', { district: selectedDistrict === 'All' ? t('allDistricts') : selectedDistrict })}</p>
              </div>
              <div className="db-flex db-items-center db-gap-2">
                <button
                  onClick={() => setZoomLevel(prev => (prev === 1 ? 1.15 : 1))}
                  className="db-action-btn"
                  title="Zoom chart"
                >
                  <Maximize2 size={12} />
                </button>
                <button
                  onClick={() => triggerExport('Growth Trend')}
                  className="db-action-btn"
                  title="Export PNG"
                >
                  <Download size={12} />
                </button>
              </div>
            </div>
            <div className="db-w-full db-flex db-items-center db-justify-center" style={{ background: 'rgba(148,163,184,0.04)', borderRadius: 12, border: '1px solid var(--border-light)', padding: 8, overflow: 'hidden' }}>
              {loading ? (
                <div style={{ height: 180, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <RefreshCw className="animate-spin" style={{ color: 'var(--sidebar-active-text)' }} />
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Filtering regional database...</span>
                </div>
              ) : (
                renderGrowthTrendChart()
              )}
            </div>
          </div>

          <div className="db-card db-flex db-flex-col db-justify-between">
            <div className="db-card-header">
              <div>
                <h2 className="db-card-title">{t('odishaHealthMap')}</h2>
                <p className="db-card-subtitle">{t('clickDistrict')}</p>
              </div>
            </div>
            {renderInteractiveMap()}
          </div>
        </section>

        {/* ── 6. NUTRITION AND BMI DETAILED CHARTS GRID ── */}
        <section className="db-grid-3col">
          <div className="db-card db-flex db-flex-col db-justify-between">
            <div className="db-card-header">
              <div>
                <h2 className="db-card-title">{t('nutritionDistribution')}</h2>
                <p className="db-card-subtitle">{t('suppKits')}</p>
              </div>
              <button
                onClick={() => triggerExport('Nutrition Distribution')}
                className="db-action-btn"
              >
                <Download size={12} />
              </button>
            </div>
            <div style={{ background: 'rgba(148,163,184,0.04)', borderRadius: 12, border: '1px solid var(--border-light)', padding: 8 }}>
              {loading ? (
                <div style={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><RefreshCw className="animate-spin" /></div>
              ) : (
                renderNutritionDistChart()
              )}
            </div>
          </div>

          <div className="db-card db-flex db-flex-col db-justify-between">
            <div className="db-card-header">
              <div>
                <h2 className="db-card-title">{t('bmiStatusRatios')}</h2>
                <p className="db-card-subtitle">{t('wastingProfiles')}</p>
              </div>
              <button
                onClick={() => triggerExport('BMI Status')}
                className="db-action-btn"
              >
                <Download size={12} />
              </button>
            </div>
            {renderBmiAnalysisChart()}
          </div>

          <div className="db-card db-flex db-flex-col db-justify-between">
            <div className="db-card-header">
              <div>
                <h2 className="db-card-title">{t('districtSeverityIndex')}</h2>
                <p className="db-card-subtitle">{t('severeMalnutrition')}</p>
              </div>
            </div>
            {renderMalnutritionHeatmap()}
            <div style={{ marginTop: 12, padding: 12, background: 'rgba(148,163,184,0.04)', borderRadius: 12, border: '1px solid var(--border-light)', fontSize: 10, lineHeight: 1.5 }}>
              💡 {t('aiInsightNote')}
            </div>
          </div>
        </section>

        {/* ── 7. TODAY'S TASKS & ACTIVITY TIMELINE GRID ── */}
        <section className="db-grid-2x1">
          <div className="db-card db-flex db-flex-col db-justify-between">
            <div>
              <div className="db-card-header">
                <div>
                  <h2 className="db-card-title">{t('nutritionTasks')}</h2>
                  <p className="db-card-subtitle">{t('dailyGoalsTracker')}</p>
                </div>
                <div className="db-relative" style={{ width: 36, height: 36 }}>
                  <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%' }}>
                    <circle cx="18" cy="18" r="16" fill="none" stroke="var(--border-light)" strokeWidth="3" />
                    {(() => {
                      const completed = tasks.filter(t => t.completed).length;
                      const pct = tasks.length > 0 ? (completed / tasks.length) * 100 : 0;
                      const offset = 100 - pct;
                      return (
                        <circle
                          cx="18"
                          cy="18"
                          r="16"
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="3"
                          strokeDasharray="100"
                          strokeDashoffset={offset}
                          className="progress-ring-circle"
                        />
                      );
                    })()}
                  </svg>
                  <div className="db-absolute" style={{ inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 'bold' }}>
                    {Math.round((tasks.filter(t => t.completed).length / (tasks.length || 1)) * 100)}%
                  </div>
                </div>
              </div>

              <div className="db-flex db-gap-2" style={{ marginBottom: 16 }}>
                <input
                  type="text"
                  placeholder={t('scheduleFollowup')}
                  value={newTaskText}
                  onChange={(e) => setNewTaskText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addTask()}
                  className="db-search-input"
                  style={{ padding: '8px 12px' }}
                />
                <button
                  onClick={addTask}
                  className="db-action-btn"
                  style={{ background: 'var(--sidebar-active-text)', color: '#FFFFFF', border: 'none' }}
                >
                  <Plus size={14} />
                </button>
              </div>

              <div className="db-flex db-flex-col db-gap-2">
                {tasks.map((task) => (
                  <div key={task.id} className="db-task-item group/task">
                    <div className="db-flex db-items-center db-gap-3">
                      <button
                        onClick={() => toggleTask(task.id)}
                        className={`db-task-checkbox ${task.completed ? 'checked' : ''}`}
                      >
                        {task.completed && <Check size={10} />}
                      </button>
                      <span style={{ fontSize: 11, textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                        {task.textKey ? t(task.textKey) : task.text}
                      </span>
                    </div>
                    <div className="db-flex db-items-center db-gap-2">
                      <span style={{
                        fontSize: 8,
                        fontWeight: 'bold',
                        textTransform: 'uppercase',
                        padding: '2px 6px',
                        borderRadius: 4,
                        background: task.priority === 'High' || task.priorityKey === 'high' ? 'rgba(239, 68, 68, 0.1)' : task.priority === 'Medium' || task.priorityKey === 'medium' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(148, 163, 184, 0.1)',
                        color: task.priority === 'High' || task.priorityKey === 'high' ? '#ef4444' : task.priority === 'Medium' || task.priorityKey === 'medium' ? '#f59e0b' : 'var(--text-secondary)'
                      }}>
                        {task.priorityKey ? t(task.priorityKey) : task.priority}
                      </span>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="db-action-btn"
                        style={{ border: 'none', background: 'transparent', padding: 2 }}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <AnimatePresence>
              {showCelebration && (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="db-flex db-items-center db-justify-between"
                  style={{
                    marginTop: 16,
                    padding: 12,
                    background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(239, 68, 68, 0.15) 100%)',
                    border: '1px solid rgba(245, 158, 11, 0.3)',
                    borderRadius: 12
                  }}
                >
                  <div className="db-flex db-items-center db-gap-2">
                    <Trophy style={{ color: '#f59e0b' }} size={16} />
                    <div>
                      <p style={{ margin: 0, fontSize: 11, fontWeight: 'bold', color: 'var(--text-light)' }}>{t('dailyGoalCompleted')}</p>
                      <p style={{ margin: 0, fontSize: 9, color: 'var(--text-secondary)' }}>{t('streakUpgraded', { streak: userStreak })}</p>
                    </div>
                  </div>
                  <span style={{ fontSize: 9, fontWeight: 'bold', background: '#f59e0b', color: '#000000', padding: '2px 6px', borderRadius: 4 }}>{t('streakBadge')}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="db-card db-flex db-flex-col db-justify-between">
            <div className="db-card-header">
              <div>
                <h2 className="db-card-title">{t('activityFeed')}</h2>
                <p className="db-card-subtitle">{t('liveUpdates')}</p>
              </div>
            </div>
            <div className="db-timeline-track">
              {timelineData.map((item) => {
                const ts = getTimelineTranslation(item);
                const Icon = item.icon;
                return (
                  <div key={item.id} className="db-relative">
                    <div className="db-timeline-bullet" style={{ backgroundColor: item.color }} />
                    
                    <div className="db-flex db-flex-wrap db-justify-between db-items-center db-gap-2" style={{ marginBottom: 4 }}>
                      <span style={{ fontSize: 11, fontWeight: 'bold', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Icon size={12} style={{ color: item.color }} />
                        {ts.title}
                      </span>
                      <span style={{ fontSize: 8, color: 'var(--text-muted)', fontFamily: 'monospace' }}>{ts.time}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: 9, color: 'var(--text-secondary)' }}>{ts.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 8. AI INSIGHTS & GAMIFICATION DETAILS ── */}
        <section className="db-grid-2x1">
          <div className="db-card db-flex db-flex-col db-justify-between">
            <div className="db-card-header">
              <div>
                <h2 className="db-card-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <BrainCircuit size={14} style={{ color: 'var(--sidebar-active-text)' }} />
                  {t('aiRecommendationEngine')}
                </h2>
                <p className="db-card-subtitle">{t('algorithmicPredictions')}</p>
              </div>
            </div>
            <div className="db-grid-3col" style={{ margin: 0 }}>
              {dashboardData[selectedDistrict].aiInsights.map((insight) => {
                const ts = getInsightTranslation(insight);
                return (
                  <div
                    key={insight.id}
                    className={`db-ai-card ${insight.type === 'critical' ? 'db-badge-critical' : insight.type === 'warning' ? 'db-badge-warning' : 'db-badge-info'}`}
                  >
                    <div>
                      <span style={{ fontSize: 8, fontWeight: 'bold', textTransform: 'uppercase', padding: '2px 6px', borderRadius: 4, background: 'rgba(255,255,255,0.15)' }}>
                        {insight.type}
                      </span>
                      <p style={{ fontSize: 10, margin: '8px 0 0 0', lineHeight: 1.5, fontWeight: 500 }}>
                        {ts.text}
                      </p>
                    </div>
                    <button
                      onClick={() => triggerToast(t('actionInitiated', { action: ts.action }))}
                      style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: 10, fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 4, padding: 0 }}
                    >
                      {ts.action}
                      <ArrowUpRight size={12} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="db-card db-flex db-flex-col db-justify-between">
            <div className="db-card-header">
              <div>
                <h2 className="db-card-title">{t('achievementsPerformance')}</h2>
                <p className="db-card-subtitle">{t('levelUpMeter')}</p>
              </div>
            </div>
            
            <div className="db-flex db-flex-col db-gap-4">
              <div>
                <div className="db-flex db-justify-between db-items-center" style={{ fontSize: 11, marginBottom: 6 }}>
                  <span style={{ fontWeight: 'bold', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Zap size={12} style={{ color: '#f59e0b' }} /> {t('levelOfficer')}
                  </span>
                  <span style={{ fontFamily: 'monospace', color: 'var(--text-primary)', fontWeight: 'bold' }}>82%</span>
                </div>
                <div style={{ width: '100%', height: 8, background: 'rgba(148, 163, 184, 0.1)', borderRadius: 99, overflow: 'hidden', border: '1px solid var(--border-light)' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '82%' }}
                    transition={{ duration: 1 }}
                    style={{ height: '100%', background: 'linear-gradient(90deg, #f59e0b 0%, #ef4444 100%)', borderRadius: 99 }}
                  />
                </div>
              </div>

              <div className="db-flex db-gap-2">
                {[
                  { titleKey: 'aiPioneer', icon: Cpu, color: 'rgba(79, 70, 229, 0.1)', tColor: '#4f46e5' },
                  { titleKey: 'healthHero', icon: Trophy, color: 'rgba(245, 158, 11, 0.1)', tColor: '#f59e0b' },
                  { titleKey: 'dataMaster', icon: Award, color: 'rgba(16, 185, 129, 0.1)', tColor: '#10b981' }
                ].map((badge) => {
                  const BIcon = badge.icon;
                  return (
                    <div
                      key={badge.titleKey}
                      className="db-flex db-flex-col db-items-center db-justify-center db-flex-1"
                      style={{
                        padding: 8,
                        borderRadius: 12,
                        backgroundColor: badge.color,
                        color: badge.tColor,
                        border: `1px solid ${badge.tColor}22`
                      }}
                    >
                      <BIcon size={14} />
                      <span style={{ fontSize: 8, fontWeight: 'bold', marginTop: 4, width: '100%', textAlign: 'center' }} className="db-truncate">{t(badge.titleKey)}</span>
                    </div>
                  );
                })}
              </div>

              <div className="db-flex db-justify-between db-items-center" style={{ padding: 10, background: 'rgba(148,163,184,0.04)', borderRadius: 12, border: '1px solid var(--border-light)' }}>
                <div>
                  <p style={{ margin: 0, fontSize: 8, color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 'bold' }}>{t('activeStreak')}</p>
                  <p style={{ margin: 0, fontSize: 11, fontWeight: '900', color: 'var(--text-primary)', marginTop: 2 }}>{t('daysStreak', { streak: userStreak })}</p>
                </div>
                <span style={{ fontSize: 9, fontWeight: 'bold', background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', padding: '3px 8px', borderRadius: 6 }}>
                  {t('active')}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── 9. QUICK ACTIONS SECTION ── */}
        <section className="db-card" style={{ position: 'relative', overflow: 'hidden' }}>
          <div className="db-card-header db-flex db-justify-between db-items-center db-flex-wrap db-gap-4">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Cpu size={16} className="db-floating-icon" style={{ color: 'var(--color-emerald)' }} />
                <h2 className="db-card-title" style={{ margin: 0 }}>{t('quickSystemActions')}</h2>
              </div>
              <p className="db-card-subtitle">{t('commonlyPerformedTasks')}</p>
            </div>
            <div className="db-radar-live-indicator">
              <span className="db-pulse-dot" style={{ '--color-emerald': 'var(--color-emerald)' }} />
              <span>AI Command Center: Active</span>
            </div>
          </div>

          {/* Futuristic Live Status Telemetry Bar */}
          <div className="db-system-radar-bar">
            <div className="db-radar-stat-item">
              <Activity size={12} style={{ color: 'var(--color-emerald)' }} />
              <span>System Integrity: <strong style={{ color: 'var(--color-emerald)' }}>Optimal</strong></span>
            </div>
            <div className="db-radar-stat-item db-stagger-1">
              <BrainCircuit size={12} style={{ color: 'var(--color-indigo)' }} />
              <span>Diagnostic Latency: <strong>34ms</strong></span>
            </div>
            <div className="db-radar-stat-item db-stagger-2">
              <Shield size={12} style={{ color: '#ef4444' }} />
              <span>Risk Alert Level: <strong style={{ color: '#ef4444' }}>Normal</strong></span>
            </div>
            <div className="db-radar-stat-item db-stagger-3">
              <Globe size={12} style={{ color: '#3b82f6' }} />
              <span>Node Network: <strong>District: {selectedDistrict}</strong></span>
            </div>
          </div>
          
          <motion.div 
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.04
                }
              }
            }}
            initial="hidden"
            animate="show"
            className="db-bento-grid"
          >
            {[
              { key: 'smartSearch', labelKey: 'smartSearch', descKey: 'descSmartSearch', color: 'rgba(59, 130, 246, 0.06)', tColor: '#3b82f6', glow: 'rgba(59, 130, 246, 0.25)', icon: Search, span: 'db-span-2', tag: 'Smart Query' },
              { key: 'aiHealthAssessment', labelKey: 'aiHealthAssessment', descKey: 'descAiHealthAssessment', color: 'rgba(139, 92, 246, 0.06)', tColor: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.25)', icon: Brain, span: 'db-span-2', tag: 'Gemini Engine' },
              
              { key: 'registerChild', labelKey: 'registerChild', descKey: 'descRegisterChild', color: 'rgba(16, 185, 129, 0.06)', tColor: '#10b981', glow: 'rgba(16, 185, 129, 0.25)', icon: UserPlus, span: '', tag: 'Clinic Registry' },
              { key: 'addNutritionRecord', labelKey: 'addNutritionRecord', descKey: 'descAddNutritionRecord', color: 'rgba(59, 130, 246, 0.06)', tColor: '#3b82f6', glow: 'rgba(59, 130, 246, 0.25)', icon: ClipboardPlus, span: '', tag: 'Daily Log' },
              { key: 'scanGrowthReport', labelKey: 'scanGrowthReport', descKey: 'descScanGrowthReport', color: 'rgba(249, 115, 22, 0.06)', tColor: '#f97316', glow: 'rgba(249, 115, 22, 0.25)', icon: Scan, span: '', tag: 'OCR Analyzer' },
              { key: 'uploadHealthData', labelKey: 'uploadHealthData', descKey: 'descUploadHealthData', color: 'rgba(245, 158, 11, 0.06)', tColor: '#f59e0b', glow: 'rgba(245, 158, 11, 0.25)', icon: Upload, span: '', tag: 'Batch Import' },
              
              { key: 'generateAiReport', labelKey: 'generateAiReport', descKey: 'descGenerateAiReport', color: 'rgba(168, 85, 247, 0.06)', tColor: '#a855f7', glow: 'rgba(168, 85, 247, 0.25)', icon: Sparkles, span: '', tag: 'Report Compile' },
              { key: 'scheduleVisit', labelKey: 'scheduleVisit', descKey: 'descScheduleVisit', color: 'rgba(6, 182, 212, 0.06)', tColor: '#06b6d4', glow: 'rgba(6, 182, 212, 0.25)', icon: Calendar, span: '', tag: 'Field Event' },
              { key: 'viewHighRisk', labelKey: 'viewHighRisk', descKey: 'descViewHighRisk', color: 'rgba(239, 68, 68, 0.06)', tColor: '#ef4444', glow: 'rgba(239, 68, 68, 0.25)', icon: ShieldAlert, span: 'db-span-2', tag: 'Clinical Triage' },
              
              { key: 'nutritionBasket', labelKey: 'nutritionBasket', descKey: 'descNutritionBasket', color: 'rgba(16, 185, 129, 0.06)', tColor: '#10b981', glow: 'rgba(16, 185, 129, 0.25)', icon: ShoppingBag, span: '', tag: 'Inventory' },
              { key: 'vaccinationTracker', labelKey: 'vaccinationTracker', descKey: 'descVaccinationTracker', color: 'rgba(244, 63, 94, 0.06)', tColor: '#f43f5e', glow: 'rgba(244, 63, 94, 0.25)', icon: Syringe, span: '', tag: 'Immunization' },
              { key: 'exportAnalytics', labelKey: 'exportAnalytics', descKey: 'descExportAnalytics', color: 'rgba(236, 72, 153, 0.06)', tColor: '#ec7299', glow: 'rgba(236, 72, 153, 0.25)', icon: Download, span: 'db-span-2', tag: 'Analytics Export' }
            ].map((btn) => {
              const BtnIcon = btn.icon;
              const isActive = activeQuickAction === btn.key;
              return (
                <motion.div
                  key={btn.key}
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 350, damping: 22 } }
                  }}
                  whileHover={{ 
                    scale: 1.03, 
                    y: -6
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    if (activeQuickAction === btn.key) {
                      setActiveQuickAction(null);
                    } else {
                      setActiveQuickAction(btn.key);
                    }
                  }}
                  className={`db-bento-card ${btn.span} ${isActive ? 'active' : ''}`}
                  style={{
                    '--glow-color': btn.glow,
                    '--icon-bg': btn.color,
                    '--icon-color': btn.tColor,
                    '--theme-border-glow': btn.tColor,
                    borderColor: isActive ? btn.tColor : 'var(--border-light)',
                    background: isActive ? `${btn.tColor}0d` : 'rgba(255,255,255,0.75)'
                  }}
                >
                  <div className="db-card-glow-layer" style={{ opacity: isActive ? 0.18 : 0 }} />
                  
                  <div className="db-bento-card-header">
                    <div className={`db-bento-icon-wrapper ${isActive ? 'db-floating-icon' : ''}`}>
                      <BtnIcon size={18} style={{ strokeWidth: isActive ? 2.8 : 2 }} />
                    </div>
                    {btn.tag && (
                      <span className="db-bento-tag" style={{
                        '--tag-bg': `${btn.tColor}12`,
                        '--tag-color': btn.tColor,
                        border: `1px solid ${btn.tColor}20`
                      }}>
                        {btn.tag}
                      </span>
                    )}
                  </div>

                  <div style={{ marginTop: 8 }}>
                    <h3 className="db-bento-title" style={{ color: isActive ? btn.tColor : 'var(--text-primary)' }}>{t(btn.labelKey)}</h3>
                    <p className="db-bento-description">{t(btn.descKey)}</p>
                  </div>

                  <div className="db-bento-dynamic-area" style={{ borderColor: isActive ? `${btn.tColor}30` : 'var(--border-light)' }}>
                    {btn.key === 'viewHighRisk' ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 'bold' }}>
                        <span className="db-pulse-dot" style={{ '--color-emerald': '#ef4444' }} />
                        {dashboardData[selectedDistrict].highRisk} critical children
                      </span>
                    ) : btn.key === 'smartSearch' ? (
                      <span style={{ color: 'var(--text-muted)' }}>Index queried: Just now</span>
                    ) : btn.key === 'aiHealthAssessment' ? (
                      <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}>WHO Growth standard</span>
                    ) : btn.key === 'nutritionBasket' ? (
                      <span style={{ color: 'var(--color-emerald)', fontWeight: 'bold' }}>Stock level: normal</span>
                    ) : btn.key === 'vaccinationTracker' ? (
                      <span style={{ color: 'var(--color-emerald)', fontWeight: 'bold' }}>Compliance: 94.8%</span>
                    ) : (
                      <span>Task ready</span>
                    )}
                    <ArrowUpRight size={12} style={{ opacity: 0.8, color: isActive ? btn.tColor : 'var(--text-secondary)' }} />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <AnimatePresence mode="wait">
            {activeQuickAction && (
              <motion.div
                key={activeQuickAction}
                initial={{ opacity: 0, scale: 0.98, y: 10, height: 0 }}
                animate={{ opacity: 1, scale: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, scale: 0.98, y: 10, height: 0 }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                style={{
                  overflow: 'hidden',
                  borderRadius: 16,
                  border: '1px solid rgba(255, 255, 255, 0.4)',
                  boxShadow: '0 20px 40px -15px rgba(31, 41, 55, 0.1), inset 0 1px 2px rgba(255,255,255,0.7)',
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.65) 100%)',
                  padding: '20px',
                  marginTop: '20px',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)'
                }}
              >
                {/* 1. Smart Search */}
                {activeQuickAction === 'smartSearch' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 'bold', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Search size={16} style={{ color: '#3b82f6' }} /> Smart Database Query Portal
                      </h4>
                      <button onClick={() => setActiveQuickAction(null)} style={{ background: 'rgba(0,0,0,0.04)', border: 'none', width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.08)'} onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.04)'}>
                        <X size={14} />
                      </button>
                    </div>
                    
                    <div>
                      {/* Search Presets */}
                      <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 9, fontWeight: '800', alignSelf: 'center', color: 'var(--text-muted)', marginRight: 4 }}>QUICK FILTERS:</span>
                        {['Amit', 'Balangir', 'Priya', 'Kalahandi', 'Critical'].map(term => (
                          <button
                            key={term}
                            type="button"
                            className="db-preset-chip"
                            onClick={() => {
                              const mockDb = [
                                { id: 'C091', name: 'Amit Roy', age: '18m', weight: '7.8kg', status: 'Critical', district: 'Kalahandi' },
                                { id: 'C092', name: 'Rashmi Nag', age: '22m', weight: '8.1kg', status: 'Underweight', district: 'Balangir' },
                                { id: 'C093', name: 'Jyoti Sahu', age: '30m', weight: '10.2kg', status: 'Severe Wasting', district: 'Keonjhar' },
                                { id: 'C094', name: 'Subhash Patra', age: '14m', weight: '6.4kg', status: 'Extreme Malnutrition', district: 'Balangir' },
                                { id: 'C095', name: 'Priya Mahakud', age: '28m', weight: '12.1kg', status: 'Normal BMI', district: 'Keonjhar' }
                              ];
                              const filtered = mockDb.filter(child => child.name.toLowerCase().includes(term.toLowerCase()) || child.district.toLowerCase().includes(term.toLowerCase()) || child.status.toLowerCase().includes(term.toLowerCase()));
                              setQuickActionState(prev => ({ ...prev, searchVal: term, searchRes: filtered }));
                            }}
                          >
                            {term}
                          </button>
                        ))}
                      </div>

                      <div style={{ position: 'relative', marginBottom: 14 }}>
                        <input
                          type="text"
                          value={quickActionState.searchVal}
                          onChange={(e) => {
                            const val = e.target.value;
                            const mockDb = [
                              { id: 'C091', name: 'Amit Roy', age: '18m', weight: '7.8kg', status: 'Critical', district: 'Kalahandi' },
                              { id: 'C092', name: 'Rashmi Nag', age: '22m', weight: '8.1kg', status: 'Underweight', district: 'Balangir' },
                              { id: 'C093', name: 'Jyoti Sahu', age: '30m', weight: '10.2kg', status: 'Severe Wasting', district: 'Keonjhar' },
                              { id: 'C094', name: 'Subhash Patra', age: '14m', weight: '6.4kg', status: 'Extreme Malnutrition', district: 'Balangir' },
                              { id: 'C095', name: 'Priya Mahakud', age: '28m', weight: '12.1kg', status: 'Normal BMI', district: 'Keonjhar' }
                            ];
                            const filtered = val.trim() === '' ? [] : mockDb.filter(child => child.name.toLowerCase().includes(val.toLowerCase()) || child.district.toLowerCase().includes(val.toLowerCase()));
                            setQuickActionState(prev => ({ ...prev, searchVal: val, searchRes: filtered }));
                          }}
                          placeholder="Search child by name, district or status code..."
                          style={{ width: '100%', padding: '12px 14px 12px 40px', borderRadius: 10, border: '1px solid var(--border-medium)', background: 'rgba(255, 255, 255, 0.6)', color: 'var(--text-primary)', fontSize: 12, outline: 'none', transition: 'border-color 0.2s, box-shadow 0.2s' }}
                          onFocus={(e) => {
                            e.target.style.borderColor = '#3b82f6';
                            e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.15)';
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = 'var(--border-medium)';
                            e.target.style.boxShadow = 'none';
                          }}
                        />
                        <Search size={16} style={{ position: 'absolute', left: 14, top: 14, color: 'var(--text-muted)' }} />
                      </div>

                      {quickActionState.searchVal && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 200, overflowY: 'auto', paddingRight: 4 }}>
                          {quickActionState.searchRes.length > 0 ? (
                            quickActionState.searchRes.map(child => (
                              <motion.div 
                                key={child.id}
                                whileHover={{ scale: 1.01, x: 2 }}
                                onClick={() => {
                                  triggerToast(`Loaded profile for child: ${child.name}`);
                                  setQuickActionState(prev => ({ ...prev, searchVal: '', searchRes: [] }));
                                  setActiveQuickAction(null);
                                }}
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                  padding: '10px 14px',
                                  borderRadius: 8,
                                  background: 'rgba(255, 255, 255, 0.8)',
                                  border: '1px solid var(--border-light)',
                                  cursor: 'pointer',
                                  boxShadow: 'var(--shadow-sm)'
                                }}
                              >
                                <div>
                                  <span style={{ fontSize: 12, fontWeight: 'bold', color: 'var(--text-light)' }}>{child.name}</span>
                                  <span style={{ fontSize: 10, color: 'var(--text-secondary)', marginLeft: 8 }}>({child.age} • {child.district})</span>
                                </div>
                                <span style={{
                                  fontSize: 9,
                                  fontWeight: '800',
                                  padding: '3px 8px',
                                  borderRadius: 6,
                                  background: child.status.includes('Normal') ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                  color: child.status.includes('Normal') ? '#10b981' : '#ef4444'
                                }}>
                                  {child.status}
                                </span>
                              </motion.div>
                            ))
                          ) : (
                            <p style={{ margin: 0, padding: '16px 0', fontSize: 11, color: 'var(--text-muted)', textAlign: 'center' }}>
                              No Anganwadi records match search parameters.
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 2. AI Health Assessment */}
                {activeQuickAction === 'aiHealthAssessment' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 'bold', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Brain size={16} style={{ color: '#8b5cf6' }} /> WHO Growth Curve diagnostics (AI)
                      </h4>
                      <button onClick={() => setActiveQuickAction(null)} style={{ background: 'rgba(0,0,0,0.04)', border: 'none', width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', cursor: 'pointer' }}>
                        <X size={14} />
                      </button>
                    </div>

                    {/* Pre-fill presets */}
                    <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                      <span style={{ fontSize: 9, fontWeight: '800', color: 'var(--text-muted)' }}>QUICK DIAGNOSTIC PRESETS:</span>
                      {[
                        { label: 'Normal Child Check', age: 24, height: 88, weight: 12.1 },
                        { label: 'Mild Underweight', age: 18, height: 80, weight: 8.8 },
                        { label: 'Critical Wasting Risk', age: 14, height: 72, weight: 6.4 }
                      ].map((preset, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className={`db-preset-chip ${quickActionState.assessAge == preset.age && quickActionState.assessHeight == preset.height && quickActionState.assessWeight == preset.weight ? 'active' : ''}`}
                          style={{
                            '--chip-bg': 'rgba(139, 92, 246, 0.08)',
                            '--chip-text': '#8b5cf6',
                            '--chip-border': '#8b5cf6'
                          }}
                          onClick={() => setQuickActionState(prev => ({ ...prev, assessAge: preset.age, assessHeight: preset.height, assessWeight: preset.weight }))}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>

                    {quickActionState.assessLoading ? (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 140 }}>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                          style={{ width: 34, height: 34, borderRadius: '50%', border: '3px solid rgba(139, 92, 246, 0.2)', borderTopColor: '#8b5cf6', marginBottom: 16 }}
                        />
                        <p style={{ margin: 0, fontSize: 11, color: 'var(--text-secondary)', fontWeight: '500' }}>Evaluating child metrics against global WHO growth databases...</p>
                      </div>
                    ) : quickActionState.assessResult ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={{ border: '1px solid rgba(139, 92, 246, 0.25)', padding: 16, borderRadius: 12, background: 'rgba(139, 92, 246, 0.03)', boxShadow: '0 8px 24px rgba(139,92,246,0.05)' }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, borderBottom: '1px solid var(--border-light)', paddingBottom: 10 }}>
                          <span style={{ fontSize: 10, fontWeight: 'bold', color: '#8b5cf6', background: 'rgba(139, 92, 246, 0.1)', padding: '4px 10px', borderRadius: 6 }}>
                            AI Diagnostics Output: Success
                          </span>
                          <span style={{ fontSize: 10, fontWeight: 'bold', color: quickActionState.assessResult.sdScore.includes('-3') ? '#ef4444' : '#f59e0b' }}>
                            WHO Standard Deviation: {quickActionState.assessResult.sdScore}
                          </span>
                        </div>
                        <p style={{ margin: '0 0 12px 0', fontSize: 12, color: 'var(--text-primary)', lineHeight: '1.5' }}>
                          <strong>Status Summary:</strong> {quickActionState.assessResult.statusText}
                        </p>
                        <p style={{ margin: '0 0 16px 0', fontSize: 11, color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: '1.4' }}>
                          <strong>Recommendation:</strong> {quickActionState.assessResult.recommendation}
                        </p>
                        
                        {/* Z-Score Curve Visual progress bar bar */}
                        <div style={{ marginBottom: 16 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: 'var(--text-muted)', marginBottom: 4 }}>
                            <span>Critical Wasting (&lt;-3SD)</span>
                            <span>Normal (0SD)</span>
                            <span>Overweight (&gt;+2SD)</span>
                          </div>
                          <div style={{ width: '100%', height: 8, background: 'linear-gradient(90deg, #ef4444 0%, #f59e0b 35%, #10b981 50%, #f59e0b 80%, #ef4444 100%)', borderRadius: 99, position: 'relative' }}>
                            <div style={{
                              position: 'absolute',
                              left: quickActionState.assessResult.sdScore.includes('-3.2') ? '15%' : quickActionState.assessResult.sdScore.includes('-2.1') ? '32%' : '52%',
                              top: -4,
                              width: 16,
                              height: 16,
                              borderRadius: '50%',
                              background: '#fff',
                              border: '3px solid #8b5cf6',
                              boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                              transform: 'translateX(-50%)'
                            }} />
                          </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                          <button
                            onClick={() => setQuickActionState(prev => ({ ...prev, assessResult: null }))}
                            style={{ padding: '6px 12px', fontSize: 11, borderRadius: 8, border: '1px solid var(--border-medium)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: '600' }}
                          >
                            Re-calculate metrics
                          </button>
                          <button
                            onClick={() => {
                              triggerToast("AI Diagnostics saved to child records database.");
                              setQuickActionState(prev => ({ ...prev, assessResult: null }));
                              setActiveQuickAction(null);
                            }}
                            style={{ padding: '6px 16px', fontSize: 11, borderRadius: 8, border: 'none', background: '#8b5cf6', color: '#fff', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(139, 92, 246, 0.2)' }}
                          >
                            Save Diagnostics
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        setQuickActionState(prev => ({ ...prev, assessLoading: true }));
                        setTimeout(() => {
                          const weight = parseFloat(quickActionState.assessWeight) || 10;
                          const height = parseFloat(quickActionState.assessHeight) || 80;
                          const ratio = weight / (height / 100);
                          
                          let sdScore = '-1.2 SD';
                          let statusText = 'Normal growth parameters detected.';
                          let recommendation = 'Maintain current balanced diet and log weekly weight markers. Child status is optimal.';
                          
                          if (ratio < 11) {
                            sdScore = '-3.2 SD';
                            statusText = 'Critical wasting / Underweight risk elevated.';
                            recommendation = 'Prescribe urgent high-protein supplementary nutrition kits. Reschedule medical check in 7 days.';
                          } else if (ratio < 13) {
                            sdScore = '-2.1 SD';
                            statusText = 'Moderate underweight warning.';
                            recommendation = 'Increase nutritional basket quota (fortified flour + milk). Reschedule home checkup in 14 days.';
                          }

                          setQuickActionState(prev => ({
                            ...prev,
                            assessLoading: false,
                            assessResult: { sdScore, statusText, recommendation }
                          }));
                        }, 1200);
                      }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 16 }}>
                          <div>
                            <label style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: 6 }}>Age (Months)</label>
                            <input
                              type="number"
                              value={quickActionState.assessAge}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, assessAge: e.target.value }))}
                              style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border-medium)', background: 'rgba(255, 255, 255, 0.6)', color: 'var(--text-primary)', fontSize: 12, outline: 'none' }}
                            />
                          </div>
                          <div>
                            <label style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: 6 }}>Height (cm)</label>
                            <input
                              type="number"
                              value={quickActionState.assessHeight}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, assessHeight: e.target.value }))}
                              style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border-medium)', background: 'rgba(255, 255, 255, 0.6)', color: 'var(--text-primary)', fontSize: 12, outline: 'none' }}
                            />
                          </div>
                          <div>
                            <label style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: 6 }}>Weight (kg)</label>
                            <input
                              type="number"
                              step="0.1"
                              value={quickActionState.assessWeight}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, assessWeight: e.target.value }))}
                              style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border-medium)', background: 'rgba(255, 255, 255, 0.6)', color: 'var(--text-primary)', fontSize: 12, outline: 'none' }}
                            />
                          </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                          <button
                            type="button"
                            onClick={() => setActiveQuickAction(null)}
                            style={{ padding: '8px 16px', fontSize: 12, borderRadius: 8, border: '1px solid var(--border-medium)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: '600' }}
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            style={{ padding: '8px 20px', fontSize: 12, borderRadius: 8, border: 'none', background: '#8b5cf6', color: '#fff', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(139, 92, 246, 0.2)' }}
                          >
                            Execute AI Scan
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )}

                {/* 3. Register Child */}
                {activeQuickAction === 'registerChild' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 'bold', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <UserPlus size={16} style={{ color: '#10b981' }} /> Anganwadi Clinic Registration Form
                      </h4>
                      <button onClick={() => setActiveQuickAction(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                        <X size={14} />
                      </button>
                    </div>
                    
                    {quickActionState.regSubmitting ? (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 140 }}>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                          style={{ width: 34, height: 34, borderRadius: '50%', border: '3px solid rgba(16, 185, 129, 0.2)', borderTopColor: '#10b981', marginBottom: 16 }}
                        />
                        <p style={{ margin: 0, fontSize: 11, color: 'var(--text-secondary)' }}>Encrypting details & adding child profile to medical database...</p>
                      </div>
                    ) : (
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        if (!quickActionState.regName.trim()) {
                          triggerToast("Please enter child name");
                          return;
                        }
                        setQuickActionState(prev => ({ ...prev, regSubmitting: true }));
                        setTimeout(() => {
                          setQuickActionState(prev => ({ ...prev, regSubmitting: false, regName: '', regAge: '' }));
                          triggerToast(`Successfully registered ${quickActionState.regName} to district registry!`);
                          setActiveQuickAction(null);
                        }, 1200);
                      }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1.5fr', gap: 12, marginBottom: 16 }}>
                          <div>
                            <label style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: 6 }}>Child Full Name</label>
                            <input
                              type="text"
                              value={quickActionState.regName}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, regName: e.target.value }))}
                              placeholder="e.g. Rahul Sen"
                              style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border-medium)', background: 'rgba(255, 255, 255, 0.6)', color: 'var(--text-primary)', fontSize: 12, outline: 'none' }}
                            />
                          </div>
                          <div>
                            <label style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: 6 }}>Age (Months)</label>
                            <input
                              type="number"
                              min="0"
                              max="72"
                              value={quickActionState.regAge}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, regAge: e.target.value }))}
                              placeholder="e.g. 24"
                              style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border-medium)', background: 'rgba(255, 255, 255, 0.6)', color: 'var(--text-primary)', fontSize: 12, outline: 'none' }}
                            />
                          </div>
                          <div>
                            <label style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: 6 }}>Gender Selection</label>
                            <div style={{ display: 'flex', gap: 6 }}>
                              {['Male', 'Female'].map(g => (
                                <button
                                  type="button"
                                  key={g}
                                  onClick={() => setQuickActionState(prev => ({ ...prev, regGender: g }))}
                                  style={{
                                    flex: 1,
                                    padding: '8px 0',
                                    fontSize: 11,
                                    borderRadius: 6,
                                    border: '1px solid',
                                    borderColor: quickActionState.regGender === g ? '#10b981' : 'var(--border-medium)',
                                    background: quickActionState.regGender === g ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.6)',
                                    color: quickActionState.regGender === g ? '#10b981' : 'var(--text-secondary)',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    transition: 'all 0.2s'
                                  }}
                                >
                                  {g}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                          <button
                            type="button"
                            onClick={() => setActiveQuickAction(null)}
                            style={{ padding: '8px 16px', fontSize: 12, borderRadius: 8, border: '1px solid var(--border-medium)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: '600' }}
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            style={{ padding: '8px 20px', fontSize: 12, borderRadius: 8, border: 'none', background: '#10b981', color: '#fff', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)' }}
                          >
                            Register Child Profile
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )}

                {/* 4. Add Nutrition Record */}
                {activeQuickAction === 'addNutritionRecord' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 'bold', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <ClipboardPlus size={16} style={{ color: '#3b82f6' }} /> Log Daily Nutrition Diagnostics
                      </h4>
                      <button onClick={() => setActiveQuickAction(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                        <X size={14} />
                      </button>
                    </div>
                    
                    {quickActionState.nutSubmitting ? (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 140 }}>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                          style={{ width: 34, height: 34, borderRadius: '50%', border: '3px solid rgba(59, 130, 246, 0.2)', borderTopColor: '#3b82f6', marginBottom: 16 }}
                        />
                        <p style={{ margin: 0, fontSize: 11, color: 'var(--text-secondary)' }}>Saving nutrition markers and index details...</p>
                      </div>
                    ) : (
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        setQuickActionState(prev => ({ ...prev, nutSubmitting: true }));
                        setTimeout(() => {
                          setQuickActionState(prev => ({ ...prev, nutSubmitting: false }));
                          triggerToast(`Daily record saved for ${quickActionState.nutChild}. Status: ${quickActionState.nutStatus}`);
                          setActiveQuickAction(null);
                        }, 1200);
                      }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1.5fr 1fr', gap: 12, marginBottom: 16 }}>
                          <div>
                            <label style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: 6 }}>Select Registered Child</label>
                            <select
                              value={quickActionState.nutChild}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, nutChild: e.target.value }))}
                              style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border-medium)', background: 'rgba(255, 255, 255, 0.8)', color: 'var(--text-primary)', fontSize: 12, outline: 'none' }}
                            >
                              <option value="Amit Roy">Amit Roy (Kalahandi)</option>
                              <option value="Priya Mahakud">Priya Mahakud (Keonjhar)</option>
                              <option value="Subhash Patra">Subhash Patra (Balangir)</option>
                              <option value="Jyoti Sahu">Jyoti Sahu (Cuttack)</option>
                            </select>
                          </div>
                          <div>
                            <label style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: 6 }}>Assigned Nutrition Class</label>
                            <select
                              value={quickActionState.nutStatus}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, nutStatus: e.target.value }))}
                              style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border-medium)', background: 'rgba(255, 255, 255, 0.8)', color: 'var(--text-primary)', fontSize: 12, outline: 'none' }}
                            >
                              <option value="Normal BMI">Normal BMI (Healthy)</option>
                              <option value="Moderately Wasted">Moderately Wasted (Risk)</option>
                              <option value="Severely Wasted">Severely Wasted (Critical)</option>
                            </select>
                          </div>
                          <div>
                            <label style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: 6 }}>Daily Meal Intake Status</label>
                            <div style={{ display: 'flex', gap: 6, height: 38, alignItems: 'center', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: 8, padding: '0 12px', fontSize: 12, color: '#10b981', fontWeight: '700' }}>
                              <Check size={14} style={{ strokeWidth: 3 }} /> Logged Today
                            </div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                          <button
                            type="button"
                            onClick={() => setActiveQuickAction(null)}
                            style={{ padding: '8px 16px', fontSize: 12, borderRadius: 8, border: '1px solid var(--border-medium)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: '600' }}
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            style={{ padding: '8px 20px', fontSize: 12, borderRadius: 8, border: 'none', background: '#3b82f6', color: '#fff', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.2)' }}
                          >
                            Log Diagnostic
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )}

                {/* 5. Scan Growth Report */}
                {activeQuickAction === 'scanGrowthReport' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 'bold', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Scan size={16} style={{ color: '#f97316' }} /> AI OCR Medical Summary Scanner
                      </h4>
                      <button onClick={() => setActiveQuickAction(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                        <X size={14} />
                      </button>
                    </div>

                    {quickActionState.scanning ? (
                      <div className="db-laser-scanner" style={{ '--theme-border-glow': '#f97316' }}>
                        <div className="db-laser-line" style={{ '--theme-border-glow': '#f97316' }} />
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', zIndex: 10 }}>
                          <p style={{ margin: 0, fontSize: 12, fontWeight: 'bold', color: '#f97316', letterSpacing: '0.1em', textTransform: 'uppercase' }}>PDF OCR Scan In Progress...</p>
                          <p style={{ margin: '6px 0 0 0', fontSize: 10, color: 'var(--text-secondary)' }}>Extracting child details and Z-scores from hospital summary...</p>
                        </div>
                      </div>
                    ) : quickActionState.scanResult ? (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ border: '1px solid rgba(249, 115, 22, 0.25)', padding: 16, borderRadius: 12, background: 'rgba(249, 115, 22, 0.03)', boxShadow: '0 8px 24px rgba(249,115,22,0.05)' }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, borderBottom: '1px solid var(--border-light)', paddingBottom: 8 }}>
                          <span style={{ fontSize: 10, fontWeight: 'bold', color: '#f97316', background: 'rgba(249, 115, 22, 0.1)', padding: '3px 8px', borderRadius: 4 }}>
                            OCR Diagnostics: Extracted
                          </span>
                          <span style={{ fontSize: 10, color: '#10b981', fontWeight: 'bold' }}>Confidence Level: 99.4%</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 11, color: 'var(--text-primary)', marginBottom: 16 }}>
                          <div><strong>Child Identifier:</strong> Subhash Patra (Balangir)</div>
                          <div><strong>Registered BMI Status:</strong> 13.4 (Malnourished)</div>
                          <div><strong>Extracted Vaccine Tags:</strong> BCG, Polio, MR1 Checked</div>
                          <div><strong>Anganwadi Clinic Code:</strong> IN-OD-BAL-04</div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                          <button
                            onClick={() => setQuickActionState(prev => ({ ...prev, scanResult: null }))}
                            style={{ padding: '6px 12px', fontSize: 11, borderRadius: 8, border: '1px solid var(--border-medium)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: '600' }}
                          >
                            Clear Report
                          </button>
                          <button
                            onClick={() => {
                              triggerToast("OCR data integrated with child profile database.");
                              setQuickActionState(prev => ({ ...prev, scanResult: null }));
                              setActiveQuickAction(null);
                            }}
                            style={{ padding: '6px 16px', fontSize: 11, borderRadius: 8, border: 'none', background: '#f97316', color: '#fff', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(249, 115, 22, 0.2)' }}
                          >
                            Commit to Profile
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <div
                        onClick={() => {
                          setQuickActionState(prev => ({ ...prev, scanning: true }));
                          setTimeout(() => {
                            setQuickActionState(prev => ({ ...prev, scanning: false, scanResult: true }));
                          }, 2200);
                        }}
                        style={{
                          border: '2px dashed rgba(249, 115, 22, 0.3)',
                          borderRadius: 12,
                          padding: '30px 20px',
                          textAlign: 'center',
                          cursor: 'pointer',
                          background: 'rgba(249, 115, 22, 0.01)',
                          transition: 'all 0.3s'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(249, 115, 22, 0.04)';
                          e.currentTarget.style.borderColor = '#f97316';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(249, 115, 22, 0.01)';
                          e.currentTarget.style.borderColor = 'rgba(249, 115, 22, 0.3)';
                        }}
                      >
                        <Scan size={30} style={{ color: '#f97316', marginBottom: 12, strokeWidth: 1.5 }} className="db-floating-icon" />
                        <p style={{ margin: 0, fontSize: 12, fontWeight: 'bold', color: 'var(--text-light)' }}>
                          Click or Drag to Upload Medical Report (PDF, JPG, PNG)
                        </p>
                        <p style={{ margin: 0, marginTop: 6, fontSize: 10, color: 'var(--text-muted)' }}>
                          WHO scanner automatically translates tables and chart markers to digital metrics
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* 6. Upload Health Data */}
                {activeQuickAction === 'uploadHealthData' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 'bold', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Upload size={16} style={{ color: '#f59e0b' }} /> Batch Register Spreadsheet Import
                      </h4>
                      <button onClick={() => setActiveQuickAction(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                        <X size={14} />
                      </button>
                    </div>
                    
                    {quickActionState.uploading ? (
                      <div style={{ padding: '6px 0' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 8, color: 'var(--text-secondary)' }}>
                          <span>Importing: <strong>{quickActionState.uploadFile || 'ang_records_kalahandi_july.csv'}</strong></span>
                          <span style={{ fontWeight: 'bold', color: '#f59e0b' }}>{quickActionState.uploadProgress}% Complete</span>
                        </div>
                        <div style={{ width: '100%', height: 6, background: 'rgba(0,0,0,0.06)', borderRadius: 99, overflow: 'hidden', marginBottom: 16 }}>
                          <div style={{ width: `${quickActionState.uploadProgress}%`, height: '100%', background: 'linear-gradient(90deg, #f59e0b, #ef4444)', transition: 'width 0.1s' }} />
                        </div>
                        
                        {/* Terminal Log Console */}
                        <div className="db-terminal-log">
                          <div className="db-terminal-line">
                            <span className="db-terminal-timestamp">[19:10:01]</span>
                            <span className="db-terminal-info">[SYS]</span>
                            <span>Opening data stream channel...</span>
                          </div>
                          {quickActionState.uploadProgress >= 20 && (
                            <div className="db-terminal-line">
                              <span className="db-terminal-timestamp">[19:10:01]</span>
                              <span className="db-terminal-info">[SYS]</span>
                              <span>Parsing spreadsheet rows (CSV format, 48 entries)...</span>
                            </div>
                          )}
                          {quickActionState.uploadProgress >= 50 && (
                            <div className="db-terminal-line">
                              <span className="db-terminal-timestamp">[19:10:02]</span>
                              <span className="db-terminal-warning">[WARN]</span>
                              <span>Corrected 3 misspelled district labels to standard codes.</span>
                            </div>
                          )}
                          {quickActionState.uploadProgress >= 80 && (
                            <div className="db-terminal-line">
                              <span className="db-terminal-timestamp">[19:10:02]</span>
                              <span className="db-terminal-info">[SYS]</span>
                              <span>Analyzing profiles against WHO growth parameters...</span>
                            </div>
                          )}
                          {quickActionState.uploadProgress >= 100 && (
                            <div className="db-terminal-line">
                              <span className="db-terminal-timestamp">[19:10:03]</span>
                              <span className="db-terminal-success">[OK]</span>
                              <span className="db-terminal-success">Successfully uploaded and synced 48 Anganwadi clinic profiles.</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div
                        onClick={() => {
                          setQuickActionState(prev => ({ ...prev, uploading: true, uploadFile: 'ang_records_kalahandi_july.csv', uploadProgress: 0 }));
                          let progress = 0;
                          const interval = setInterval(() => {
                            progress += 10;
                            setQuickActionState(prev => ({ ...prev, uploadProgress: progress }));
                            if (progress >= 100) {
                              clearInterval(interval);
                              setTimeout(() => {
                                setQuickActionState(prev => ({ ...prev, uploading: false }));
                                triggerToast("Import Success: 48 Anganwadi registers fully parsed!");
                                setActiveQuickAction(null);
                              }, 1000);
                            }
                          }, 250);
                        }}
                        style={{
                          border: '2px dashed rgba(245, 158, 11, 0.3)',
                          borderRadius: 12,
                          padding: '30px 20px',
                          textAlign: 'center',
                          cursor: 'pointer',
                          background: 'rgba(245, 158, 11, 0.01)',
                          transition: 'all 0.3s'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(245, 158, 11, 0.04)';
                          e.currentTarget.style.borderColor = '#f59e0b';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(245, 158, 11, 0.01)';
                          e.currentTarget.style.borderColor = 'rgba(245, 158, 11, 0.3)';
                        }}
                      >
                        <Upload size={30} style={{ color: '#f59e0b', marginBottom: 12, strokeWidth: 1.5 }} className="db-floating-icon" />
                        <p style={{ margin: 0, fontSize: 12, fontWeight: 'bold', color: 'var(--text-light)' }}>
                          Click to select Clinic CSV or Excel register spreadsheet
                        </p>
                        <p style={{ margin: 0, marginTop: 6, fontSize: 10, color: 'var(--text-muted)' }}>
                          Our parser automatically aligns headers to child database schema with AI column mapping
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* 7. Generate AI Report */}
                {activeQuickAction === 'generateAiReport' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 'bold', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Sparkles size={16} style={{ color: '#a855f7' }} /> Gemini AI Analytics Compiler
                      </h4>
                      <button onClick={() => setActiveQuickAction(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                        <X size={14} />
                      </button>
                    </div>
                    
                    {quickActionState.aiReportLoading ? (
                      <div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 100 }}>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                            style={{ width: 34, height: 34, borderRadius: '50%', border: '3px solid rgba(168, 85, 247, 0.2)', borderTopColor: '#a855f7', marginBottom: 14 }}
                          />
                          <p style={{ margin: 0, fontSize: 11, color: 'var(--text-secondary)', fontWeight: 'bold' }}>
                            {quickActionState.aiReportStep === 1 && "1/3: Analyzing local district nutrition curves..."}
                            {quickActionState.aiReportStep === 2 && "2/3: Simulating predictive intervention outcomes..."}
                            {quickActionState.aiReportStep === 3 && "3/3: Drafting policy response summaries..."}
                          </p>
                        </div>
                        
                        {/* Terminal Console Logs */}
                        <div className="db-terminal-log" style={{ color: '#c084fc', borderColor: 'rgba(168, 85, 247, 0.2)' }}>
                          <div className="db-terminal-line">
                            <span className="db-terminal-timestamp">[GEMINI-AI]</span>
                            <span className="db-terminal-info">[LOAD]</span>
                            <span>Spinning up LLM inference engine nodes...</span>
                          </div>
                          {quickActionState.aiReportStep >= 1 && (
                            <div className="db-terminal-line">
                              <span className="db-terminal-timestamp">[GEMINI-AI]</span>
                              <span className="db-terminal-info">[CALC]</span>
                              <span>Scanning child database profiles for district: {selectedDistrict}...</span>
                            </div>
                          )}
                          {quickActionState.aiReportStep >= 2 && (
                            <div className="db-terminal-line">
                              <span className="db-terminal-timestamp">[GEMINI-AI]</span>
                              <span className="db-terminal-info">[MATH]</span>
                              <span>Modeling wasting probability distributions based on monsoon rain cycles...</span>
                            </div>
                          )}
                          {quickActionState.aiReportStep >= 3 && (
                            <div className="db-terminal-line">
                              <span className="db-terminal-timestamp">[GEMINI-AI]</span>
                              <span className="db-terminal-success">[DONE]</span>
                              <span className="db-terminal-success">Formulating draft recommendations...</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : quickActionState.aiReportResult ? (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={{ border: '1px solid rgba(168, 85, 247, 0.25)', padding: 16, borderRadius: 12, background: 'rgba(168, 85, 247, 0.03)', boxShadow: '0 8px 24px rgba(168,85,247,0.05)' }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, borderBottom: '1px solid var(--border-light)', paddingBottom: 10 }}>
                          <span style={{ fontSize: 10, fontWeight: 'bold', color: '#a855f7', background: 'rgba(168, 85, 247, 0.1)', padding: '4px 10px', borderRadius: 6 }}>
                            Report Compiled #A109-OD
                          </span>
                          <span style={{ fontSize: 10, color: 'var(--text-secondary)', fontWeight: 'bold' }}>Model Confidence: 98.6%</span>
                        </div>
                        <p style={{ margin: '0 0 12px 0', fontSize: 12, color: 'var(--text-primary)', lineHeight: '1.5' }}>
                          <strong>Predictive Insight:</strong> Anemia risk is forecasted to increase by 4.2% next month in {selectedDistrict} if supplementary nutrition supply rates fluctuate. Recommend direct allocation of Fortified Iron supplement packs.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                          <button
                            onClick={() => setQuickActionState(prev => ({ ...prev, aiReportResult: null }))}
                            style={{ padding: '6px 12px', fontSize: 11, borderRadius: 8, border: '1px solid var(--border-medium)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: '600' }}
                          >
                            Close
                          </button>
                          <button
                            onClick={() => {
                              triggerToast("AI Report compiled successfully as PDF!");
                              setQuickActionState(prev => ({ ...prev, aiReportResult: null }));
                              setActiveQuickAction(null);
                            }}
                            style={{ padding: '6px 16px', fontSize: 11, borderRadius: 8, border: 'none', background: '#a855f7', color: '#fff', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, boxShadow: '0 4px 12px rgba(168, 85, 247, 0.2)' }}
                          >
                            <Download size={12} /> Download PDF Report
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <div style={{ textAlign: 'center', padding: '16px 0' }}>
                        <p style={{ margin: '0 0 16px 0', fontSize: 12, color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                          Generate an instant, predictive AI health diagnostic report detailing nutrition deficits, wasting forecasts, and Anganwadi action markers using Gemini.
                        </p>
                        <button
                          onClick={() => {
                            setQuickActionState(prev => ({ ...prev, aiReportLoading: true, aiReportStep: 1 }));
                            setTimeout(() => {
                              setQuickActionState(prev => ({ ...prev, aiReportStep: 2 }));
                              setTimeout(() => {
                                setQuickActionState(prev => ({ ...prev, aiReportStep: 3 }));
                                setTimeout(() => {
                                  setQuickActionState(prev => ({ ...prev, aiReportLoading: false, aiReportResult: true }));
                                }, 800);
                              }, 800);
                            }, 800);
                          }}
                          style={{ padding: '10px 24px', fontSize: 12, borderRadius: 8, border: 'none', background: '#a855f7', color: '#fff', fontWeight: 'bold', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 12px rgba(168, 85, 247, 0.2)' }}
                        >
                          <Sparkles size={14} /> Compile Health Diagnostic Report
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* 8. Schedule Visit */}
                {activeQuickAction === 'scheduleVisit' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 'bold', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Calendar size={16} style={{ color: '#06b6d4' }} /> Schedule Anganwadi Center Field Visit
                      </h4>
                      <button onClick={() => setActiveQuickAction(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                        <X size={14} />
                      </button>
                    </div>
                    
                    {quickActionState.visitSubmitting ? (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 140 }}>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                          style={{ width: 34, height: 34, borderRadius: '50%', border: '3px solid rgba(6, 182, 212, 0.2)', borderTopColor: '#06b6d4', marginBottom: 16 }}
                        />
                        <p style={{ margin: 0, fontSize: 11, color: 'var(--text-secondary)' }}>Securing slot, notifying center supervisor and logging event...</p>
                      </div>
                    ) : (
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        if (!quickActionState.visitDate) {
                          triggerToast("Please pick a visit date");
                          return;
                        }
                        setQuickActionState(prev => ({ ...prev, visitSubmitting: true }));
                        setTimeout(() => {
                          setQuickActionState(prev => ({ ...prev, visitSubmitting: false }));
                          triggerToast(`Field visit scheduled at ${quickActionState.visitCenter} for ${quickActionState.visitDate}. Notification dispatched!`);
                          setActiveQuickAction(null);
                        }, 1200);
                      }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', gap: 12, marginBottom: 16 }}>
                          <div>
                            <label style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: 6 }}>Target Anganwadi Center</label>
                            <select
                              value={quickActionState.visitCenter}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, visitCenter: e.target.value }))}
                              style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border-medium)', background: 'rgba(255, 255, 255, 0.8)', color: 'var(--text-primary)', fontSize: 12, outline: 'none' }}
                            >
                              <option value="Balangir Center #4">Balangir Center #4</option>
                              <option value="Keonjhar Center #3">Keonjhar Center #3</option>
                              <option value="Kalahandi Center #1">Kalahandi Center #1</option>
                            </select>
                          </div>
                          <div>
                            <label style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: 6 }}>Select Visit Date</label>
                            <input
                              type="date"
                              value={quickActionState.visitDate}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, visitDate: e.target.value }))}
                              style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: '1px solid var(--border-medium)', background: 'rgba(255, 255, 255, 0.8)', color: 'var(--text-primary)', fontSize: 12, outline: 'none' }}
                            />
                          </div>
                          <div>
                            <label style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: 6 }}>Preferred Time Slot</label>
                            <select
                              value={quickActionState.visitTimeSlot}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, visitTimeSlot: e.target.value }))}
                              style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border-medium)', background: 'rgba(255, 255, 255, 0.8)', color: 'var(--text-primary)', fontSize: 12, outline: 'none' }}
                            >
                              <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM (Morning)</option>
                              <option value="01:00 PM - 03:00 PM">01:00 PM - 03:00 PM (Afternoon)</option>
                              <option value="03:00 PM - 05:00 PM">03:00 PM - 05:00 PM (Evening)</option>
                            </select>
                          </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                          <button
                            type="button"
                            onClick={() => setActiveQuickAction(null)}
                            style={{ padding: '8px 16px', fontSize: 12, borderRadius: 8, border: '1px solid var(--border-medium)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: '600' }}
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            style={{ padding: '8px 20px', fontSize: 12, borderRadius: 8, border: 'none', background: '#06b6d4', color: '#fff', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(6, 182, 212, 0.2)' }}
                          >
                            Confirm Visit Schedule
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )}

                {/* 9. View High-Risk Children */}
                {activeQuickAction === 'viewHighRisk' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 'bold', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <ShieldAlert size={16} style={{ color: '#ef4444' }} /> Urgent Clinic Triage: High-Risk Children ({selectedDistrict})
                      </h4>
                      <button onClick={() => setActiveQuickAction(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                        <X size={14} />
                      </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 12 }}>
                      {quickActionState.highRiskChildren.map(child => (
                        <motion.div
                          key={child.id}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '12px 16px',
                            borderRadius: 10,
                            background: child.actionTaken ? 'rgba(16, 185, 129, 0.02)' : 'rgba(239, 68, 68, 0.02)',
                            border: child.actionTaken ? '1px solid rgba(16, 185, 129, 0.15)' : '1px solid rgba(239, 68, 68, 0.18)',
                            boxShadow: 'var(--shadow-sm)',
                            transition: 'all 0.3s'
                          }}
                        >
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                              <span style={{ fontSize: 12, fontWeight: 'bold', color: 'var(--text-light)' }}>{child.name}</span>
                              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>({child.age} • {child.weight})</span>
                            </div>
                            <span style={{ fontSize: 9, color: 'var(--text-secondary)' }}>Standard Growth Deviation: <strong>{child.deviation}</strong></span>
                          </div>
                          
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <span style={{ fontSize: 9, fontWeight: '800', color: child.status === 'Critical' ? '#ef4444' : '#f59e0b', background: child.status === 'Critical' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)', padding: '3px 8px', borderRadius: 4 }}>
                              {child.status}
                            </span>
                            <motion.button
                              whileTap={{ scale: 0.95 }}
                              onClick={() => {
                                setQuickActionState(prev => ({
                                  ...prev,
                                  highRiskChildren: prev.highRiskChildren.map(c => c.id === child.id ? { ...c, actionTaken: true } : c)
                                }));
                                triggerToast(`Dispatched Urgent Nutritional Assistance Kit for ${child.name}.`);
                              }}
                              disabled={child.actionTaken}
                              style={{
                                padding: '6px 12px',
                                fontSize: 10,
                                borderRadius: 6,
                                border: 'none',
                                background: child.actionTaken ? 'rgba(16, 185, 129, 0.15)' : '#ef4444',
                                color: child.actionTaken ? '#10b981' : '#fff',
                                cursor: child.actionTaken ? 'default' : 'pointer',
                                fontWeight: 'bold',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 4,
                                boxShadow: child.actionTaken ? 'none' : '0 4px 10px rgba(239, 68, 68, 0.25)'
                              }}
                            >
                              {child.actionTaken ? (
                                <>
                                  <Check size={10} style={{ strokeWidth: 3 }} /> Dispatched
                                </>
                              ) : (
                                'Dispatch Kit'
                              )}
                            </motion.button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 10. Nutrition Basket */}
                {activeQuickAction === 'nutritionBasket' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 'bold', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <ShoppingBag size={16} style={{ color: '#10b981' }} /> Supplementary Nutrition Allocation Panel
                      </h4>
                      <button onClick={() => setActiveQuickAction(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                        <X size={14} />
                      </button>
                    </div>

                    {quickActionState.basketSubmitting ? (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 140 }}>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                          style={{ width: 34, height: 34, borderRadius: '50%', border: '3px solid rgba(16, 185, 129, 0.2)', borderTopColor: '#10b981', marginBottom: 16 }}
                        />
                        <p style={{ margin: 0, fontSize: 11, color: 'var(--text-secondary)' }}>Re-allocating storage stock values and sync updates...</p>
                      </div>
                    ) : (
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        setQuickActionState(prev => ({ ...prev, basketSubmitting: true }));
                        setTimeout(() => {
                          setQuickActionState(prev => ({ ...prev, basketSubmitting: false }));
                          triggerToast(`Allocation successful: Dispatched ${quickActionState.basketMilk}L Milk & ${quickActionState.basketProtein}kg Protein Mix.`);
                          setActiveQuickAction(null);
                        }, 1200);
                      }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4 }}>
                              <span>Fortified Milk Allocation</span>
                              <strong style={{ color: 'var(--color-emerald)' }}>{quickActionState.basketMilk} Liters</strong>
                            </div>
                            <input
                              type="range"
                              min="10"
                              max="500"
                              value={quickActionState.basketMilk}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, basketMilk: e.target.value }))}
                              className="db-command-slider"
                              style={{ '--theme-border-glow': '#10b981' }}
                            />
                          </div>
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4 }}>
                              <span>Protein Mix Allocation</span>
                              <strong style={{ color: 'var(--color-emerald)' }}>{quickActionState.basketProtein} kg</strong>
                            </div>
                            <input
                              type="range"
                              min="10"
                              max="300"
                              value={quickActionState.basketProtein}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, basketProtein: e.target.value }))}
                              className="db-command-slider"
                              style={{ '--theme-border-glow': '#10b981' }}
                            />
                          </div>
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4 }}>
                              <span>Micronutrient Sachets Allocation</span>
                              <strong style={{ color: 'var(--color-emerald)' }}>{quickActionState.basketSachets} units</strong>
                            </div>
                            <input
                              type="range"
                              min="50"
                              max="500"
                              value={quickActionState.basketSachets}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, basketSachets: e.target.value }))}
                              className="db-command-slider"
                              style={{ '--theme-border-glow': '#10b981' }}
                            />
                          </div>
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-secondary)', marginBottom: 4 }}>
                              <span>Vitamin A Drops Allocation</span>
                              <strong style={{ color: 'var(--color-emerald)' }}>{quickActionState.basketVitamins} vials</strong>
                            </div>
                            <input
                              type="range"
                              min="20"
                              max="400"
                              value={quickActionState.basketVitamins}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, basketVitamins: e.target.value }))}
                              className="db-command-slider"
                              style={{ '--theme-border-glow': '#10b981' }}
                            />
                          </div>
                        </div>
                        
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                          <button
                            type="button"
                            onClick={() => setActiveQuickAction(null)}
                            style={{ padding: '8px 16px', fontSize: 12, borderRadius: 8, border: '1px solid var(--border-medium)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: '600' }}
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            style={{ padding: '8px 20px', fontSize: 12, borderRadius: 8, border: 'none', background: '#10b981', color: '#fff', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)' }}
                          >
                            Authorize Dispatch Allocation
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )}

                {/* 11. Vaccination Tracker */}
                {activeQuickAction === 'vaccinationTracker' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 'bold', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Syringe size={16} style={{ color: '#f43f5e' }} /> Immunization & Vaccine Supply Tracker
                      </h4>
                      <button onClick={() => setActiveQuickAction(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                        <X size={14} />
                      </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
                      {quickActionState.vaccinations.map(vac => (
                        <div
                          key={vac.id}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '10px 14px',
                            borderRadius: 8,
                            background: 'rgba(244, 63, 94, 0.01)',
                            border: '1px solid rgba(244, 63, 94, 0.12)',
                            boxShadow: 'var(--shadow-sm)'
                          }}
                        >
                          <div>
                            <span style={{ fontSize: 12, fontWeight: 'bold', color: 'var(--text-light)' }}>{vac.name}</span>
                            <span style={{ fontSize: 10, color: 'var(--text-secondary)', marginLeft: 8 }}>Compliance Rate: <strong>{vac.compliance}</strong></span>
                          </div>
                          
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{
                              fontSize: 9,
                              fontWeight: '800',
                              padding: '2px 8px',
                              borderRadius: 4,
                              background: vac.status === 'Low Stock' ? 'rgba(239, 68, 68, 0.1)' : vac.status === 'Replenishing' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                              color: vac.status === 'Low Stock' ? '#ef4444' : vac.status === 'Replenishing' ? '#f59e0b' : '#10b981'
                            }}>
                              {vac.status}
                            </span>
                            <button
                              onClick={() => {
                                setQuickActionState(prev => ({
                                  ...prev,
                                  vaccinations: prev.vaccinations.map(v => v.id === vac.id ? { ...v, status: 'Fully Supplied' } : v)
                                }));
                                triggerToast(`Logistics order dispatched to replenish ${vac.name} center stock.`);
                              }}
                              disabled={vac.status === 'Fully Supplied'}
                              style={{
                                padding: '4px 10px',
                                fontSize: 10,
                                borderRadius: 6,
                                border: '1px solid var(--border-medium)',
                                background: vac.status === 'Fully Supplied' ? 'rgba(0,0,0,0.02)' : '#fff',
                                color: vac.status === 'Fully Supplied' ? 'var(--text-muted)' : 'var(--text-secondary)',
                                cursor: vac.status === 'Fully Supplied' ? 'default' : 'pointer',
                                fontWeight: '700',
                                transition: 'all 0.2s'
                              }}
                              onMouseEnter={(e) => {
                                if (vac.status !== 'Fully Supplied') {
                                  e.currentTarget.style.borderColor = '#f43f5e';
                                  e.currentTarget.style.color = '#f43f5e';
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (vac.status !== 'Fully Supplied') {
                                  e.currentTarget.style.borderColor = 'var(--border-medium)';
                                  e.currentTarget.style.color = 'var(--text-secondary)';
                                }
                              }}
                            >
                              {vac.status === 'Fully Supplied' ? 'Supplied' : 'Order Stock'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 12. Export Analytics */}
                {activeQuickAction === 'exportAnalytics' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <h4 style={{ margin: 0, fontSize: 14, fontWeight: 'bold', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Download size={16} style={{ color: '#ec7299' }} /> Export Clinic Node Analytics
                      </h4>
                      <button onClick={() => setActiveQuickAction(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                        <X size={14} />
                      </button>
                    </div>
                    
                    {quickActionState.exporting ? (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 140 }}>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                          style={{ width: 34, height: 34, borderRadius: '50%', border: '3px solid rgba(236, 72, 153, 0.2)', borderTopColor: '#ec7299', marginBottom: 16 }}
                        />
                        <p style={{ margin: 0, fontSize: 11, color: 'var(--text-secondary)' }}>Compiling chart datasets, generating bundle, and encrypting file...</p>
                      </div>
                    ) : (
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        setQuickActionState(prev => ({ ...prev, exporting: true }));
                        setTimeout(() => {
                          setQuickActionState(prev => ({ ...prev, exporting: false }));
                          triggerToast(`Successfully exported ${quickActionState.exportRange} analytics in ${quickActionState.exportFormat} format.`);
                          setActiveQuickAction(null);
                        }, 1200);
                      }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.2fr 1fr', gap: 12, marginBottom: 16 }}>
                          <div>
                            <label style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: 6 }}>Export Data Format</label>
                            <div style={{ display: 'flex', gap: 4 }}>
                              {['PDF', 'Excel', 'JSON'].map(fmt => (
                                <button
                                  type="button"
                                  key={fmt}
                                  onClick={() => setQuickActionState(prev => ({ ...prev, exportFormat: fmt }))}
                                  style={{
                                    flex: 1,
                                    padding: '8px 0',
                                    fontSize: 11,
                                    borderRadius: 6,
                                    border: '1px solid',
                                    borderColor: quickActionState.exportFormat === fmt ? '#ec7299' : 'var(--border-medium)',
                                    background: quickActionState.exportFormat === fmt ? 'rgba(236, 72, 153, 0.1)' : 'rgba(255, 255, 255, 0.6)',
                                    color: quickActionState.exportFormat === fmt ? '#ec7299' : 'var(--text-secondary)',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    transition: 'all 0.2s'
                                  }}
                                >
                                  {fmt}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <label style={{ display: 'block', fontSize: 10, textTransform: 'uppercase', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: 6 }}>Select Time Range</label>
                            <select
                              value={quickActionState.exportRange}
                              onChange={(e) => setQuickActionState(prev => ({ ...prev, exportRange: e.target.value }))}
                              style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border-medium)', background: 'rgba(255, 255, 255, 0.8)', color: 'var(--text-primary)', fontSize: 12, outline: 'none' }}
                            >
                              <option value="Last 7 Days">Last 7 Days</option>
                              <option value="Last 30 Days">Last 30 Days</option>
                              <option value="Current Quarter">Current Quarter</option>
                              <option value="Year to Date">Year to Date</option>
                            </select>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                            <button
                              type="submit"
                              style={{ width: '100%', padding: '10px 0', fontSize: 12, borderRadius: 8, border: 'none', background: '#ec7299', color: '#fff', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, boxShadow: '0 4px 12px rgba(236, 72, 153, 0.2)' }}
                            >
                              <Download size={14} /> Export Node Data
                            </button>
                          </div>
                        </div>
                      </form>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* ── 10. SYSTEM FOOTER ANALYTICS ── */}
        <footer className="db-flex db-flex-wrap db-gap-6" style={{ padding: 16, marginTop: 'auto', borderTop: '1px solid var(--border-light)' }}>
          <div className="db-footer-metric">{t('serverStatus')}: <span style={{ color: '#10b981' }}>{t('online')}</span></div>
          <div className="db-footer-metric">{t('aiProcessing')}: <span>{t('load', { pct: 12 })}</span></div>
          <div className="db-footer-metric">{t('lastSync')}: <span>{t('justNow')}</span></div>
          <div className="db-footer-metric">{t('iotDevices')}: <span>{t('onlineCount', { count: 431 })}</span></div>
          <div className="db-footer-metric">{t('syncVersion')}: <span>v2.4.1</span></div>
          <div className="db-footer-metric">{t('activeUsers')}: <span>{t('onlineCount', { count: 1248 })}</span></div>
        </footer>

      </main>

      {/* ── 11. FLOATING AI ASSISTANT WIDGET ── */}
      <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 50, display: 'flex', flexDirection: 'column', alignItems: 'end' }}>
        <AnimatePresence>
          {isAiOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="db-assistant-panel"
            >
              <div className="db-flex db-justify-between db-items-center" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: 8, marginBottom: 8 }}>
                <div className="db-flex db-items-center db-gap-2">
                  <BrainCircuit size={14} style={{ color: 'var(--sidebar-active-text)' }} />
                  <span style={{ fontWeight: 'bold', color: 'var(--text-light)', fontSize: 11 }}>{t('aiAssistantPortal')}</span>
                </div>
                <div className="db-flex db-items-center db-gap-1">
                  <div className="db-flex" style={{ marginRight: 8 }}>
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                  </div>
                  <button onClick={() => setIsAiOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                    <X size={14} />
                  </button>
                </div>
              </div>

              <div className="db-assistant-messages dashboard-scroll">
                {aiHistory.map((msg, i) => (
                  <div
                    key={i}
                    className={`db-chat-bubble ${msg.sender === 'ai' ? 'ai' : 'user'}`}
                  >
                    {msg.textKey ? t(msg.textKey) : msg.text}
                  </div>
                ))}
                {isAiTyping && (
                  <div className="db-chat-bubble ai" style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ width: 4, height: 4, backgroundColor: 'var(--text-muted)', borderRadius: '50%' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ width: 4, height: 4, backgroundColor: 'var(--text-muted)', borderRadius: '50%' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ width: 4, height: 4, backgroundColor: 'var(--text-muted)', borderRadius: '50%' }} />
                  </div>
                )}
              </div>

              <div className="db-flex db-gap-1" style={{ padding: '8px 0', overflowX: 'auto', whiteSpace: 'nowrap' }}>
                <button
                  onClick={() => { setAiMessage(t('Explain Growth Trend')); handleAiSend(); }}
                  className="db-quick-action-btn"
                  style={{ padding: '4px 8px', fontSize: 9, borderRadius: 12, border: '1px solid var(--border-light)', background: 'rgba(148,163,184,0.05)', color: 'var(--text-secondary)' }}
                >
                  {t('Explain Growth Trend')}
                </button>
                <button
                  onClick={() => { setAiMessage(t('Show high risk cases')); handleAiSend(); }}
                  className="db-quick-action-btn"
                  style={{ padding: '4px 8px', fontSize: 9, borderRadius: 12, border: '1px solid var(--border-light)', background: 'rgba(148,163,184,0.05)', color: 'var(--text-secondary)' }}
                >
                  {t('Show high risk cases')}
                </button>
                <button
                  onClick={() => { setAiMessage(t('Show Balangir statistics')); handleAiSend(); }}
                  className="db-quick-action-btn"
                  style={{ padding: '4px 8px', fontSize: 9, borderRadius: 12, border: '1px solid var(--border-light)', background: 'rgba(148,163,184,0.05)', color: 'var(--text-secondary)' }}
                >
                  {t('Show Balangir statistics')}
                </button>
              </div>

              <div className="db-flex db-gap-2" style={{ borderTop: '1px solid var(--border-light)', paddingTop: 8 }}>
                <input
                  type="text"
                  placeholder={t('askQuestionPlaceholder')}
                  value={aiMessage}
                  onChange={(e) => setAiMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAiSend()}
                  className="db-search-input"
                  style={{ padding: '6px 12px' }}
                />
                <button
                  onClick={handleAiSend}
                  className="db-action-btn"
                  style={{ background: 'var(--sidebar-active-text)', color: '#FFFFFF', border: 'none' }}
                >
                  <Send size={12} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => {
            setIsAiOpen(!isAiOpen);
            triggerToast(t(isAiOpen ? 'aiPanelCollapsed' : 'aiPanelExpanded'));
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="db-assistant-trigger"
        >
          <MessageSquare size={20} className="animate-pulse" />
        </motion.button>
      </div>

    </div>
  );
}