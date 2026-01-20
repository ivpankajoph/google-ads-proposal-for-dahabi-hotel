
import React from 'react';
import { Search, Image, PhoneCall, MapPin, Target, CheckCircle2, TrendingUp, BarChart3, Clock, Zap } from 'lucide-react';

export const COLORS = {
  blue: '#4285F4',
  red: '#EA4335',
  yellow: '#FBBC05',
  green: '#34A853',
};

export const PLATFORMS = [
  {
    title: "Google Search Ads",
    description: "Primary Focus: Target travelers actively searching for airport accommodation.",
    features: ["Hotel near Delhi Airport", "Budget hotel near IGI Airport", "High-intent user targeting"],
    color: COLORS.blue,
    icon: <Search className="w-6 h-6" />,
  },
  {
    title: "Google Display Ads",
    description: "Brand Visibility: Visually engaging banners on travel-related websites.",
    features: ["Improve brand recall", "Target luxury & transit travelers", "Visual storytelling"],
    color: COLORS.red,
    icon: <Image className="w-6 h-6" />,
  },
  {
    title: "Google Call Ads",
    description: "Instant Inquiries: Direct call buttons for immediate booking.",
    features: ["Direct calls from SERP", "Perfect for last-minute travelers", "Higher conversion rates"],
    color: COLORS.yellow,
    icon: <PhoneCall className="w-6 h-6" />,
  },
  {
    title: "Google Map Ads",
    description: "Local SEO: Be visible when travelers browse nearby on Maps.",
    features: ["Capture nearby travelers", "Increase walk-ins", "Location advantage focus"],
    color: COLORS.green,
    icon: <MapPin className="w-6 h-6" />,
  }
];

export const KEYWORDS = [
  "Hotel near Delhi Airport",
  "Hotels near IGI Airport Terminal 3",
  "Budget hotel near Delhi Airport",
  "Transit hotel near Delhi Airport",
  "Overnight stay hotel near Delhi Airport",
  "Hotel near Aerocity Delhi"
];

export const AD_EXTENSIONS = [
  { name: "Call Extension", icon: <PhoneCall className="w-4 h-4" /> },
  { name: "Location Extension", icon: <MapPin className="w-4 h-4" /> },
  { name: "Sitelink Extension", icon: <Zap className="w-4 h-4" /> },
  { name: "Callout Extension", icon: <CheckCircle2 className="w-4 h-4" /> },
  { name: "Structured Snippets", icon: <BarChart3 className="w-4 h-4" /> }
];

export const OBJECTIVES = [
  "Increase direct room bookings",
  "Generate high-quality booking inquiries",
  "Improve online visibility for airport searches",
  "Capture high-intent travelers (transit, overnight)",
  "Reduce dependency on OTAs"
];
