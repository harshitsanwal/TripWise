/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BudgetBreakdown {
  min: number;
  comfortable: number;
  premium: number;
}

export interface Route {
  mode: string;
  time: string;
  costRange: string;
  comfort: number;
  note: string;
  steps: string[];
  experience?: string;
}

export interface Destination {
  name: string;
  type: 'domestic' | 'international';
  currency?: string;
  currencySymbol?: string;
  tripStyles: string[];
  routes: {
    fastest: Route;
    cheapest: Route;
    scenic: Route;
  };
  compareTransport?: {
    flight: string;
    road: string;
  };
  suggestions?: {
    style: string;
    place: string;
    why: string;
  }[];
  accommodations?: {
    poor: { type: string; name: string; price: string };
    decent: { type: string; name: string; price: string };
    premium: { type: string; name: string; price: string };
  };
  itineraryActivities?: {
    morning: string[];
    afternoon: string[];
    evening: string[];
  };
  festivals?: {
    name: string;
    month: number; // 1-12
    day: number;
    description: string;
    location: string;
  }[];
  budget: {
    transport: BudgetBreakdown;
    accommodation: BudgetBreakdown;
    food: BudgetBreakdown;
    activities: { name: string; cost: number }[];
    localTransport: BudgetBreakdown;
  };
  highlights: string[];
  foods: string[];
  bestSeason: string;
  language: string;
  safetyRating: number;
  weatherCity: string;
}

export const CURRENCY_INFO: Record<string, { code: string; tip: string; atmTip: string; usage: string }> = {
  "Thailand": { code: "THB", tip: "Cash is king for street food, cards in malls.", atmTip: "Use blue ATMs (KBank) for better rates.", usage: "Mixed, lean on cash" },
  "Japan": {
    code: "JPY",
    tip: "Carry cash everywhere, though cards are growing.",
    atmTip: "7-Eleven ATMs are most reliable for foreign cards.",
    usage: "Strongly Cash"
  },
  "UAE": { code: "AED", tip: "Cards accepted almost everywhere.", atmTip: "Many ATMs are fee-free for major banks.", usage: "Strongly Card" },
  "UK": { code: "GBP", tip: "Contactless is everywhere, even street performers.", atmTip: "Avoid 'Euronet' ATMs due to high fees.", usage: "Cards/Contactless" },
  "Singapore": { code: "SGD", tip: "Cards accepted everywhere, including Hawker centres via QR.", atmTip: "DBS/POSB ATMs are common.", usage: "Strongly Card" },
  "Indonesia": { code: "IDR", tip: "Cash for local shops, cards for resort hotels.", atmTip: "BCA or Mandiri ATMs are reliable.", usage: "Mixed, lean on cash" },
  "Nepal": { code: "NPR", tip: "Highly cash dependent. Indian Rupees (smaller notes) often accepted.", atmTip: "ATMs mostly in Kathmandu/Pokhara.", usage: "Cash" },
  "Sri Lanka": { code: "LKR", tip: "Cash is essential outside major hotels.", atmTip: "Commercial Bank or Sampath Bank ATMs are stable.", usage: "Cash" },
  "Malaysia": { code: "MYR", tip: "Cards in cities, cash for local Mamaks.", atmTip: "Maybank ATMs are ubiquitous.", usage: "Mixed" },
  "Australia": { code: "AUD", tip: "Very card-friendly, cash is rarely needed.", atmTip: "Big 4 bank ATMs are standard.", usage: "Strongly Card" },
  "France": { code: "EUR", tip: "Tipping is appreciated but not mandatory.", atmTip: "BNP Paribas or Societe Generale are great.", usage: "Cards" },
  "England": { code: "GBP", tip: "Standard tipping is 10-12%.", atmTip: "Barclays or HSBC.", usage: "Cards" }
};

export const DESTINATIONS: Record<string, Destination> = {
  "Manali": {
    name: "Manali (Himachal Pradesh)",
    type: 'domestic',
    tripStyles: ["Adventurous", "Peaceful & Relaxing"],
    routes: {
      fastest: { mode: "Flight + Taxi", time: "4.5h", costRange: "₹8,000 - ₹12,000", comfort: 4, note: "Fly to Bhuntar, then 1.5h cab.", steps: ["Delhi", "Bhuntar", "Manali"] },
      cheapest: { mode: "HRTC Volvo Bus", time: "14h", costRange: "₹1,200 - ₹1,800", comfort: 3, note: "Overnight luxury bus from Delhi.", steps: ["Delhi", "ISBT Kashmere Gate", "Manali"] },
      scenic: { mode: "Self Drive", time: "12h", costRange: "₹5,000 - ₹7,000", comfort: 4, note: "Stunning mountain roads via Kiratpur.", steps: ["Delhi", "Chandigarh", "Mandi", "Manali"] }
    },
    budget: {
      transport: { min: 2500, comfortable: 6000, premium: 15000 },
      accommodation: { min: 800, comfortable: 3500, premium: 8500 },
      food: { min: 400, comfortable: 1200, premium: 3000 },
      activities: [
        { name: "Solang Valley Paragliding", cost: 2500 },
        { name: "Rohtang Pass Permit/Cab", cost: 3500 },
        { name: "Hidimba Temple Entry", cost: 0 }
      ],
      localTransport: { min: 200, comfortable: 1000, premium: 2500 }
    },
    highlights: ["Rohtang Pass", "Old Manali Cafes", "Solang Valley", "Vashisht Hot Springs", "Jogini Waterfalls"],
    foods: ["Siddu", "Trout Fish", "Thukpa", "Himachali Dham"],
    bestSeason: "March to June (Pleasant), Dec to Feb (Snow)",
    language: "Hindi, Pahari",
    safetyRating: 5,
    weatherCity: "Manali"
  },
  "Goa": {
    name: "Goa (Coastal India)",
    type: 'domestic',
    tripStyles: ["🎉 Mildly Exciting", "Peaceful & Relaxing"],
    routes: {
      fastest: { mode: "Flight", time: "2.5h", costRange: "₹4,000 - ₹9,000", comfort: 5, note: "Direct flights from all major cities.", steps: ["Origin", "Mopa/Dabolim", "Resort"] },
      cheapest: { mode: "Sleeper Train", time: "12-24h", costRange: "₹800 - ₹1,500", comfort: 2, note: "Budget friendly, book well in advance.", steps: ["Origin", "Madgaon/Thivim", "Goa"] },
      scenic: { mode: "Mumbai-Goa Cruise", time: "16h", costRange: "₹7,000 - ₹15,000", comfort: 5, note: "Luxury experience across the Konkan coast.", steps: ["Mumbai", "Arabian Sea", "Goa Port"] }
    },
    budget: {
      transport: { min: 1500, comfortable: 5000, premium: 12000 },
      accommodation: { min: 600, comfortable: 4000, premium: 15000 },
      food: { min: 500, comfortable: 2000, premium: 5000 },
      activities: [
        { name: "Scuba Diving", cost: 3000 },
        { name: "Casino Entry", cost: 2500 },
        { name: "Water Sports Combo", cost: 2000 }
      ],
      localTransport: { min: 300, comfortable: 800, premium: 2000 }
    },
    highlights: ["Palolem Beach", "Fort Aguada", "Dudhsagar Falls", "Panjim Latin Quarter", "Anjuna Flea Market"],
    foods: ["Fish Recheado", "Goan Curry", "Bebinca", "Feni"],
    bestSeason: "November to February",
    language: "Konkani, English, Hindi",
    safetyRating: 4,
    weatherCity: "Panaji"
  },
  "Thailand": {
    name: "Thailand",
    type: 'international',
    currency: "THB",
    currencySymbol: "฿",
    tripStyles: ["🌍 Everything (All-Rounder)", "🎉 Mildly Exciting"],
    routes: {
      fastest: { mode: "Direct Flight", time: "4h", costRange: "₹18,000 - ₹35,000", comfort: 5, note: "Regular flights from Delhi/Mumbai.", steps: ["India", "Bangkok/Phuket"] },
      cheapest: { mode: "Indirect Flight", time: "7h+", costRange: "₹15,000 - ₹22,000", comfort: 4, note: "Layover in KL or Singapore.", steps: ["India", "Kuala Lumpur", "Bangkok"] },
      scenic: { mode: "Island Hopping Ferry", time: "2h", costRange: "₹1,500 - ₹3,000", comfort: 4, note: "Speedboat between Phuket and Phi Phi.", steps: ["Phuket", "Phi Phi Islands", "Krabi"] }
    },
    budget: {
      transport: { min: 16000, comfortable: 25000, premium: 50000 },
      accommodation: { min: 1000, comfortable: 5000, premium: 18000 },
      food: { min: 600, comfortable: 2500, premium: 6000 },
      activities: [
        { name: "Grand Palace Entrance", cost: 1200 },
        { name: "Full Day Island Tour", cost: 3500 },
        { name: "Thai Massage (1hr)", cost: 800 }
      ],
      localTransport: { min: 400, comfortable: 1200, premium: 4000 }
    },
    highlights: ["Phi Phi Islands", "Grand Palace Bangkok", "Chiang Mai Temples", "Full Moon Party", "Railay Beach"],
    foods: ["Pad Thai", "Tom Yum Goong", "Mango Sticky Rice", "Som Tum"],
    bestSeason: "November to April",
    language: "Thai, English",
    safetyRating: 4,
    weatherCity: "Bangkok"
  },
  "Jaipur": {
    name: "Jaipur (Rajasthan)",
    type: 'domestic',
    tripStyles: ["Cultural & Historic"],
    routes: {
      fastest: { mode: "Flight", time: "1h", costRange: "₹3,000 - ₹5,000", comfort: 5, note: "Short hops from Delhi/Mumbai.", steps: ["Origin", "Sanganer Airport"] },
      cheapest: { mode: "Shatabdi Express", time: "4.5h", costRange: "₹800 - ₹1,500", comfort: 4, note: "Fast and reliable morning train.", steps: ["Delhi", "Alwar", "Jaipur"] },
      scenic: { mode: "Self Drive (NH48)", time: "5.5h", costRange: "₹2,000 - ₹4,000", comfort: 4, note: "Smooth highway with great dhabas.", steps: ["Delhi", "Gurgaon", "Neemrana", "Jaipur"] }
    },
    budget: {
      transport: { min: 1000, comfortable: 4000, premium: 9000 },
      accommodation: { min: 800, comfortable: 3500, premium: 15000 },
      food: { min: 400, comfortable: 1200, premium: 4000 },
      activities: [
        { name: "Amer Fort Composite Ticket", cost: 500 },
        { name: "City Palace Tour", cost: 700 },
        { name: "Hot Air Balloon Ride", cost: 12000 }
      ],
      localTransport: { min: 300, comfortable: 1000, premium: 2500 }
    },
    highlights: ["Hawa Mahal", "Amer Fort", "City Palace", "Chokhi Dhani", "Jantar Mantar"],
    foods: ["Dal Baati Churma", "Laal Maas", "Pyaaz Kachori", "Ghevar"],
    bestSeason: "October to March",
    language: "Hindi, Rajasthani",
    safetyRating: 4,
    weatherCity: "Jaipur"
  },
  "Munnar": {
    name: "Munnar (Kerala)",
    type: 'domestic',
    tripStyles: ["Peaceful & Relaxing", "Countryside & Riverside"],
    routes: {
      fastest: { mode: "Flight + Cab", time: "4h", costRange: "₹6,000 - ₹10,000", comfort: 4, note: "Fly to Kochi, then 3.5h scenic drive.", steps: ["Origin", "Kochi", "Munnar"] },
      cheapest: { mode: "KSRTC Bus", time: "5h", costRange: "₹300 - ₹600", comfort: 2, note: "Local state bus from Kochi.", steps: ["Kochi", "Aluva", "Munnar"] },
      scenic: { mode: "Western Ghats Drive", time: "4h", costRange: "₹3,000 - ₹5,000", comfort: 5, note: "Drive through tea plantations and waterfalls.", steps: ["Kochi", "Adimali", "Munnar"] }
    },
    budget: {
      transport: { min: 2000, comfortable: 5000, premium: 12000 },
      accommodation: { min: 1000, comfortable: 4500, premium: 12000 },
      food: { min: 300, comfortable: 1000, premium: 2500 },
      activities: [
        { name: "Eravikulam National Park", cost: 200 },
        { name: "Tea Museum Entry", cost: 150 },
        { name: "Kathakali & Kalaripayattu Show", cost: 500 }
      ],
      localTransport: { min: 400, comfortable: 1200, premium: 3000 }
    },
    highlights: ["Tea Gardens", "Anamudi Peak", "Mattupetty Dam", "Attukad Waterfalls", "Echo Point"],
    foods: ["Kerala Sadya", "Appam with Stew", "Banana Fritters", "Toddy Shop Meen Curry"],
    bestSeason: "September to March",
    language: "Malayalam, English, Tamil",
    safetyRating: 5,
    weatherCity: "Munnar"
  },
  "UAE": {
    name: "UAE (Dubai)",
    type: 'international',
    currency: "AED",
    currencySymbol: "د.إ",
    tripStyles: ["🌍 Everything (All-Rounder)", "🎉 Mildly Exciting"],
    routes: {
      fastest: { mode: "Direct Flight", time: "3.5h", costRange: "₹22,000 - ₹40,000", comfort: 5, note: "Emirates or Indigo direct flights.", steps: ["India", "Dubai (DXB)"] },
      cheapest: { mode: "Budget Flight", time: "4h", costRange: "₹18,000 - ₹25,000", comfort: 3, note: "Air Arabia or FlyDubai to Sharjah.", steps: ["India", "Sharjah (SHJ)", "Dubai"] },
      scenic: { mode: "Desert Safari Drive", time: "2h", costRange: "₹4,000 - ₹7,000", comfort: 4, note: "Dune bashing experience.", steps: ["Dubai City", "Lahbab Desert", "Bedouin Camp"] }
    },
    budget: {
      transport: { min: 20000, comfortable: 35000, premium: 70000 },
      accommodation: { min: 2000, comfortable: 8000, premium: 30000 },
      food: { min: 800, comfortable: 3000, premium: 12000 },
      activities: [
        { name: "Burj Khalifa At The Top", cost: 4500 },
        { name: "Desert Safari & Dinner", cost: 3500 },
        { name: "Global Village Entry", cost: 500 }
      ],
      localTransport: { min: 500, comfortable: 1500, premium: 6000 }
    },
    highlights: ["Burj Khalifa", "Dubai Mall", "Palm Jumeirah", "Museum of the Future", "Old Dubai Souks"],
    foods: ["Shawarma", "Al Harees", "Luqaimat", "Mandhi"],
    bestSeason: "November to March",
    language: "Arabic, English",
    safetyRating: 5,
    weatherCity: "Dubai"
  },
  "Leh": {
    name: "Leh-Ladakh",
    type: 'domestic',
    tripStyles: ["🏔️ Adventurous"],
    routes: {
      fastest: { mode: "Flight", time: "1.5h", costRange: "₹6,000 - ₹15,000", comfort: 5, note: "Stunning aerial views of the Himalayas.", steps: ["Delhi", "Leh KBR Airport"] },
      cheapest: { mode: "Manali-Leh Bus", time: "18h", costRange: "₹2,500 - ₹4,000", comfort: 1, note: "High altitude adventure, only in summer.", steps: ["Manali", "Rohtang", "Sarchu", "Leh"] },
      scenic: { mode: "Bike Road Trip", time: "2 Days", costRange: "₹10,000 - ₹20,000", comfort: 2, note: "The ultimate biker's pilgrimage.", steps: ["Manali", "Jispa", "Sarchu", "Pang", "Leh"] }
    },
    budget: {
      transport: { min: 5000, comfortable: 12000, premium: 25000 },
      accommodation: { min: 800, comfortable: 3500, premium: 9000 },
      food: { min: 400, comfortable: 1000, premium: 2500 },
      activities: [
        { name: "Pangong Lake Trip", cost: 5000 },
        { name: "Nubra Valley Safari", cost: 6000 },
        { name: "Inner Line Permit", cost: 600 }
      ],
      localTransport: { min: 1000, comfortable: 3000, premium: 7000 }
    },
    highlights: ["Pangong Lake", "Khardung La", "Nubra Valley", "Hemis Monastery", "Magnetic Hill"],
    foods: ["Thukpa", "Skyu", "Butter Tea", "Momos"],
    bestSeason: "June to September",
    language: "Ladakhi, Hindi, Tibetan",
    safetyRating: 5,
    weatherCity: "Leh"
  },
  "Rishikesh": {
    name: "Rishikesh (Uttarakhand)",
    type: 'domestic',
    tripStyles: ["Peaceful & Relaxing", "Adventurous", "Countryside & Riverside"],
    routes: {
      fastest: { mode: "Flight + Taxi", time: "2.5h", costRange: "₹3,000 - ₹5,500", comfort: 4, note: "Fly to Dehradun, then 45 min cab.", steps: ["Delhi", "Dehradun (DED)", "Rishikesh"] },
      cheapest: { mode: "Bus", time: "6h", costRange: "₹400 - ₹800", comfort: 3, note: "Regular state and private buses.", steps: ["Delhi", "Haridwar", "Rishikesh"] },
      scenic: { mode: "Train", time: "5h", costRange: "₹600 - ₹1,200", comfort: 4, note: "Yog Nagri Rishikesh Express.", steps: ["Delhi", "Meerut", "Rishikesh"] }
    },
    budget: {
      transport: { min: 800, comfortable: 3000, premium: 8000 },
      accommodation: { min: 500, comfortable: 2500, premium: 10000 },
      food: { min: 300, comfortable: 800, premium: 2000 },
      activities: [
        { name: "River Rafting (16km)", cost: 1500 },
        { name: "Bungee Jumping", cost: 3500 },
        { name: "Ganga Aarti", cost: 0 }
      ],
      localTransport: { min: 200, comfortable: 600, premium: 1500 }
    },
    festivals: [
      { name: "International Yoga Festival", month: 3, day: 1, description: "A world-famous event for yoga enthusiasts.", location: "Parmarth Niketan" },
      { name: "Ganga Dusshera", month: 6, day: 1, description: "Celebrating the descent of the Ganges.", location: "Triveni Ghat" }
    ],
    highlights: ["Laxman Jhula", "Triveni Ghat", "Beatles Ashram", "Parmarth Niketan", "Shivpuri Rafting"],
    foods: ["Masala Chai", "Aloo Poori", "Fruit Bowls", "Israeli Bakery items"],
    bestSeason: "September to June",
    language: "Hindi, English",
    safetyRating: 5,
    weatherCity: "Rishikesh"
  },
  "Singapore": {
    name: "Singapore",
    type: 'international',
    currency: "SGD",
    currencySymbol: "$",
    tripStyles: ["🌍 Everything (All-Rounder)", "🎉 Mildly Exciting"],
    routes: {
      fastest: { mode: "Direct Flight", time: "4.5h", costRange: "₹25,000 - ₹45,000", comfort: 5, note: "SIA or Indigo direct flights.", steps: ["India", "Changi (SIN)"] },
      cheapest: { mode: "Indirect Flight", time: "8h+", costRange: "₹18,000 - ₹28,000", comfort: 4, note: "Layover in Bangkok or KL.", steps: ["India", "Bangkok", "Singapore"] },
      scenic: { mode: "Cable Car Ride", time: "30m", costRange: "₹2,000 - ₹3,500", comfort: 5, note: "Stunning views to Sentosa Island.", steps: ["Mount Faber", "HarbourFront", "Sentosa"] }
    },
    budget: {
      transport: { min: 20000, comfortable: 35000, premium: 70000 },
      accommodation: { min: 3000, comfortable: 12000, premium: 35000 },
      food: { min: 1000, comfortable: 3500, premium: 10000 },
      activities: [
        { name: "Universal Studios Ticket", cost: 5000 },
        { name: "Gardens by the Bay", cost: 1800 },
        { name: "Night Safari", cost: 3000 }
      ],
      localTransport: { min: 500, comfortable: 1500, premium: 5000 }
    },
    highlights: ["Gardens by the Bay", "Marina Bay Sands", "Sentosa Island", "Universal Studios", "Little India"],
    foods: ["Hainanese Chicken Rice", "Chili Crab", "Laksa", "Satay"],
    bestSeason: "February to April",
    language: "English, Mandarin, Malay, Tamil",
    safetyRating: 5,
    weatherCity: "Singapore"
  },
  "Bali": {
    name: "Bali (Indonesia)",
    type: 'international',
    currency: "IDR",
    currencySymbol: "Rp",
    tripStyles: ["Peaceful & Relaxing", "🎉 Mildly Exciting", "Countryside & Riverside"],
    routes: {
      fastest: { mode: "Direct Flight", time: "7h", costRange: "₹35,000 - ₹55,000", comfort: 5, note: "Relatively new direct connectivity.", steps: ["India", "Denpasar (DPS)"], experience: "Fast and stress-free." },
      cheapest: { mode: "Indirect Flight", time: "11h+", costRange: "₹25,000 - ₹35,000", comfort: 4, note: "Layover in KL or Singapore.", steps: ["India", "Kuala Lumpur", "Bali"], experience: "Tiring but saves money for better hotels." },
      scenic: { mode: "Ubud Rice Terrace Trek", time: "2h", costRange: "₹1,000 - ₹2,000", comfort: 3, note: "Stunning walk through Tegalalang.", steps: ["Ubud Center", "Rice Terraces", "Jungle Swings"], experience: "Best for photography." }
    },
    compareTransport: {
      flight: "Essential for international travel. Offers maximum safety and speed.",
      road: "Only viable once in Bali. Use private drivers for a premium experience or scooters for budget adventure."
    },
    suggestions: [
      { style: "Peaceful & Relaxing", place: "Ubud", why: "Lush jungles, rice terraces, and art galleries." },
      { style: "🎉 Mildly Exciting", place: "Seminyak", why: "Beach clubs, luxury shopping, and sunset cocktails." },
      { style: "Countryside & Riverside", place: "Sidemen", why: "Off-the-beaten-path river valleys and traditional life." }
    ],
    budget: {
      transport: { min: 25000, comfortable: 40000, premium: 80000 },
      accommodation: { min: 1000, comfortable: 6000, premium: 20000 },
      food: { min: 600, comfortable: 2000, premium: 7000 },
      activities: [
        { name: "Ubud Jungle Swing", cost: 1500 },
        { name: "Mount Batur Sunrise Trek", cost: 3500 },
        { name: "Uluwatu Kecak Dance", cost: 800 }
      ],
      localTransport: { min: 400, comfortable: 1200, premium: 4000 }
    },
    highlights: ["Ubud Monkey Forest", "Uluwatu Temple", "Seminyak Beach", "Mount Batur", "Tegalalang Rice Terrace"],
    foods: ["Nasi Goreng", "Babi Guling", "Sate Lilit", "Pisang Goreng"],
    bestSeason: "April to October",
    language: "Indonesian, Balinese, English",
    safetyRating: 4,
    weatherCity: "Denpasar"
  },
  "Japan": {
    name: "Japan",
    type: 'international',
    currency: "JPY",
    currencySymbol: "¥",
    tripStyles: ["Cultural & Historic", "🌍 Everything (All-Rounder)", "Peaceful & Relaxing"],
    routes: {
      fastest: { mode: "Direct Flight", time: "8h", costRange: "₹45,000 - ₹85,000", comfort: 5, note: "Fly to Narita or Haneda.", steps: ["India", "Tokyo (HND)"], experience: "Ultimate comfort and speed." },
      cheapest: { mode: "Shinkansen (Bullet Train)", time: "2.5h", costRange: "₹8,000 - ₹12,000", comfort: 5, note: "Best way to travel between Tokyo and Kyoto.", steps: ["Tokyo", "Osaka", "Kyoto"], experience: "World-class efficiency. Better than flying domestic." },
      scenic: { mode: "Road Trip (Hokkaido)", time: "4d+", costRange: "₹15,000 - ₹25,000", comfort: 4, note: "Rent a car for north Japan views.", steps: ["Sapporo", "Otaru", "Furano"], experience: "Breathtaking landscapes, very safe roads." }
    },
    compareTransport: {
      flight: "Best for initial arrival. Very punctual.",
      road: "Japanese roads are perfect, but Shinkansen is often the superior 'experience' for travelers."
    },
    suggestions: [
      { style: "Cultural & Historic", place: "Kyoto", why: "The heart of traditional Japan with thousands of temples." },
      { style: "🌍 Everything (All-Rounder)", place: "Tokyo", why: "Neon lights meets ancient shrines." },
      { style: "Peaceful & Relaxing", place: "Hakone", why: "Mountains, hot springs (Onsen), and views of Mt. Fuji." }
    ],
    accommodations: {
      poor: { type: "Capsule Hotel", name: "Nine Hours Shinjuku", price: "₹2,500" },
      decent: { type: "Business Hotel", name: "APA Hotel Kyoto", price: "₹8,500" },
      premium: { type: "Luxury Ryokan", name: "Hoshinoya Tokyo", price: "₹45,000" }
    },
    itineraryActivities: {
      morning: ["Tsukiji Outer Market Breakfast", "Senso-ji Temple Visit", "Arashiyama Bamboo Grove Walk"],
      afternoon: ["Akihabara Tech District Explore", "Gion District Walking Tour", "TeamLab Borderless Digital Art"],
      evening: ["Shinjuku Golden Gai Drinks", "Kaiseki Dinner in Kyoto", "Shibuya Crossing & Hachiko"]
    },
    festivals: [
      { name: "Cherry Blossom (Hanami)", month: 4, day: 1, description: "Viewing cherry blossoms in full bloom.", location: "Nationwide" },
      { name: "Gion Matsuri", month: 7, day: 17, description: "One of the most famous festivals in Japan with massive floats.", location: "Kyoto" },
      { name: "Takayama Autumn Festival", month: 10, day: 9, description: "Beautiful lantern-lit floats in a countryside setting.", location: "Takayama" }
    ],
    budget: {
      transport: { min: 40000, comfortable: 70000, premium: 150000 },
      accommodation: { min: 3000, comfortable: 10000, premium: 40000 },
      food: { min: 1500, comfortable: 4500, premium: 15000 },
      activities: [
        { name: "Universal Studios Japan", cost: 6000 },
        { name: "Tea Ceremony in Kyoto", cost: 2500 },
        { name: "TeamLab Borderless", cost: 2200 }
      ],
      localTransport: { min: 1000, comfortable: 3000, premium: 8000 }
    },
    highlights: ["Mount Fuji", "Fushimi Inari Shrine", "Arashiyama Bamboo Grove", "Gion District", "Akihabara"],
    foods: ["Sushi", "Ramen", "Tempura", "Matcha Sweets"],
    bestSeason: "March to May (Cherry Blossom) or October to November",
    language: "Japanese, English",
    safetyRating: 5,
    weatherCity: "Tokyo"
  },
  "Alleppey": {
    name: "Alleppey (Kerala)",
    type: 'domestic',
    tripStyles: ["Countryside & Riverside", "Peaceful & Relaxing"],
    routes: {
      fastest: { mode: "Flight + Cab", time: "3.5h", costRange: "₹5,000 - ₹9,000", comfort: 4, note: "Fly to Kochi, then 2h drive.", steps: ["Origin", "Kochi", "Alleppey"] },
      cheapest: { mode: "Train", time: "10h+", costRange: "₹600 - ₹1,200", comfort: 2, note: "Coastal train route is beautiful.", steps: ["Origin", "Ernakulam", "Alleppey"] },
      scenic: { mode: "Boat Transfer", time: "4h", costRange: "₹2,500 - ₹5,000", comfort: 5, note: "Shikara or houseboat from nearby points.", steps: ["Kochi", "Backwaters", "Alleppey"] }
    },
    budget: {
      transport: { min: 1500, comfortable: 4000, premium: 10000 },
      accommodation: { min: 1200, comfortable: 6000, premium: 15000 },
      food: { min: 400, comfortable: 1200, premium: 3500 },
      activities: [
        { name: "Houseboat Overnight Cruise", cost: 12000 },
        { name: "Shikara Village Tour", cost: 2500 },
        { name: "Alappuzha Beach visit", cost: 0 }
      ],
      localTransport: { min: 300, comfortable: 1000, premium: 2500 }
    },
    accommodations: {
      poor: { type: "Homestay / Hostel", name: "Hostel Alleppey", price: "₹800" },
      decent: { type: "Boutique Resort", name: "Lemon Tree Vembanad", price: "₹5,500" },
      premium: { type: "Luxury Houseboat", name: "Spice Coast Cruises", price: "₹18,000" }
    },
    itineraryActivities: {
      morning: ["Paddy field walk", "Canoe Cruise in narrow canals", "Visit Alappuzha lighthouse"],
      afternoon: ["Toddy shop lunch", "Coir making village tour", "Relax at Marari beach"],
      evening: ["Sunset Boat Cruise", "Traditional Kerala Dinner", "Night walk by the backwaters"]
    },
    highlights: ["Backwater Houseboats", "Alleppey Beach", "Pathiramanal Island", "Ambalappuzha Temple", "Marari Beach"],
    foods: ["Karimeen Pollichathu", "Kerala Prawn Curry", "Puttu and Kadala", "Appam"],
    bestSeason: "November to February",
    language: "Malayalam, English",
    safetyRating: 5,
    weatherCity: "Alappuzha"
  },
  "France": {
    name: "France (Europe)",
    type: 'international',
    currency: "EUR",
    currencySymbol: "€",
    tripStyles: ["Cultural & Historic", "Peaceful & Relaxing"],
    routes: {
      fastest: { mode: "Direct Flight", time: "9h", costRange: "₹55,000 - ₹95,000", comfort: 5, note: "Fly to Paris (CDG).", steps: ["India", "Paris"] },
      cheapest: { mode: "Indirect Flight", time: "13h+", costRange: "₹45,000 - ₹60,000", comfort: 4, note: "Layover in Istanbul or Doha.", steps: ["India", "Istanbul", "Paris"] },
      scenic: { mode: "TGV High Speed Train", time: "3h", costRange: "₹5,000 - ₹10,000", comfort: 5, note: "Stunning views from Paris to Nice.", steps: ["Paris", "Lyon", "Nice"] }
    },
    compareTransport: {
      flight: "Fastest for arrival. European airports are busy but efficient.",
      road: "Driving in France is a joy, especially in Provence or the Loire Valley."
    },
    festivals: [
      { name: "Bastille Day", month: 7, day: 14, description: "National day with massive fireworks and parades.", location: "Nationwide (Paris)" },
      { name: "Fête de la Musique", month: 6, day: 21, description: "Free music everywhere in the streets.", location: "Nationwide" }
    ],
    suggestions: [
      { style: "Cultural & Historic", place: "Paris", why: "The city of lights, museums, and history." },
      { style: "Peaceful & Relaxing", place: "Provence", why: "Lavender fields, slow life, and great wine." }
    ],
    budget: {
      transport: { min: 45000, comfortable: 80000, premium: 160000 },
      accommodation: { min: 4000, comfortable: 15000, premium: 45000 },
      food: { min: 2000, comfortable: 6000, premium: 18000 },
      activities: [
        { name: "Louvre Museum", cost: 2000 },
        { name: "Eiffel Tower Summit", cost: 3000 },
        { name: "Wine Tasting Tour", cost: 8000 }
      ],
      localTransport: { min: 1000, comfortable: 3000, premium: 9000 }
    },
    accommodations: {
      poor: { type: "Budget Hotel", name: "Hotel Ibis Paris", price: "₹4,500" },
      decent: { type: "Boutique Hotel", name: "Hotel Rivoli Paris", price: "₹14,000" },
      premium: { type: "Palace Hotel", name: "The Ritz Paris", price: "₹85,000" }
    },
    itineraryActivities: {
      morning: ["Louvre Museum Early Access", "Notre Dame Cathedral Walk", "Versailles Palace Grounds"],
      afternoon: ["Champs-Élysées Shopping", "Montmartre Artist Square", "Seine River Lunch Cruise"],
      evening: ["Eiffel Tower Light Show", "Moulin Rouge Cabaret", "Dinner at Le Marais"]
    },
    highlights: ["Eiffel Tower", "Louvre", "Mont Saint-Michel", "French Riviera", "Loire Valley"],
    foods: ["Croissants", "Coq au Vin", "Ratatouille", "Macarons"],
    bestSeason: "April to June or September to October",
    language: "French, English",
    safetyRating: 4,
    weatherCity: "Paris"
  }
};

export const TRIP_STYLES = [
  { id: 'adventurous', emoji: '🏔️', title: 'Adventurous', desc: 'High-energy, treks, and adrenaline-pumping activities.', locations: 'Leh, Manali, Swiss Alps' },
  { id: 'peaceful', emoji: '🧘', title: 'Peaceful', desc: 'Quiet, meditative, and soulful escapes for inner calm.', locations: 'Rishikesh, Bhutan, Kyoto' },
  { id: 'relaxing', emoji: '🏖️', title: 'Relaxing', desc: 'Slow pace, luxury spas, and effortless leisure.', locations: 'Maldives, Kerala, Santorini' },
  { id: 'cultural', emoji: '🏛️', title: 'Cultural', desc: 'Deep dives into local traditions, ceremonies, and art.', locations: 'Varanasi, Kyoto, Rome' },
  { id: 'historical', emoji: '🏰', title: 'Historical', desc: 'Ancient monuments, ruins, and grand architecture.', locations: 'Hampi, Athens, Cairo' },
  { id: 'spiritual', emoji: '📿', title: 'Spiritual', desc: 'Temples, yoga retreats, and sacred sites.', locations: 'Dharamshala, Bali, Sedona' },
  { id: 'nature', emoji: '🌿', title: 'Nature & Wildlife', desc: 'National parks, safaris, and bird watching.', locations: 'Sri Lanka, Kenya, Amazon' },
  { id: 'culinary', emoji: '🍜', title: 'Culinary', desc: 'Night markets, local delicacies, and food tours.', locations: 'Japan, Thailand, Vietnam' },
  { id: 'luxurious', emoji: '💎', title: 'Luxurious', desc: 'High-end stays, private tours, and premium experiences.', locations: 'Dubai, Paris, Singapore' },
  { id: 'budget', emoji: '🎟️', title: 'Budget-Friendly', desc: 'Maximum experience with minimum spend.', locations: 'Vietnam, Georgia, Nepal' },
  { id: 'offbeat', emoji: '🗺️', title: 'Offbeat', desc: 'Hidden gems and lesser-known local wonders.', locations: 'Spiti Valley, Socotra, Gili Meno' },
  { id: 'artistic', emoji: '🎨', title: 'Artistic', desc: 'Galleries, street art, and creative workshops.', locations: 'Berlin, Mexico City, Florence' },
  { id: 'countryside', emoji: '🚜', title: 'Countryside', desc: 'Rustic farm stays, rolling hills, and nature walks.', locations: 'Tuscany, Coorg, Swiss Alps' },
  { id: 'coastal', emoji: '🐚', title: 'Coastal', desc: 'Beach hopping, surfing, and fresh seafood.', locations: 'Goa, Amalfi Coast, Gold Coast' },
  { id: 'urban', emoji: '🌆', title: 'Urban Explorer', desc: 'Neon lights, skyscrapers, and city rhythms.', locations: 'Tokyo, New York, Hong Kong' },
  { id: 'nomad', emoji: '💻', title: 'Digital Nomad', desc: 'Co-working spaces, great cafes, and fast Wi-Fi.', locations: 'Bali, Lisbon, Medellin' },
  { id: 'educational', emoji: '🎓', title: 'Educational', desc: 'Museums, science centers, and learning experiences.', locations: 'Oxford, Boston, Geneva' },
  { id: 'mystery', emoji: '❓', title: 'Mystery', desc: 'Off-grid secrets and surprise discoveries.', locations: 'Hidden Islands, Secret Valleys' },
  { id: 'sustainable', emoji: '🌍', title: 'Sustainable', desc: 'Low-impact travel and indigenous community visits.', locations: 'Costa Rica, Norway, Bhutan' },
  { id: 'photography', emoji: '📸', title: 'Photography', desc: 'Chasing the golden hour and scenic viewpoints.', locations: 'Iceland, Namibia, Ladakh' },
  { id: 'eco-tourism', emoji: '🍃', title: 'Eco-Tourism', desc: 'Sustainable stays and preserving nature.', locations: 'Costa Rica, Norway, Kerala' },
  { id: 'backpacking', emoji: '🎒', title: 'Backpacking', desc: 'Budget-friendly, hostels, and local transport.', locations: 'Vietnam, Thailand, Himachal' },
  { id: 'romantic', emoji: '💖', title: 'Romantic', desc: 'Intimate settings and candlelight moments.', locations: 'Bali, Paris, Venice' },
  { id: 'nightlife', emoji: '💃', title: 'Nightlife', desc: 'Clubbing, late-night bars, and vibrant party scenes.', locations: 'Ibiza, Berlin, Las Vegas' },
  { id: 'shopping', emoji: '🛍️', title: 'Shopping', desc: 'High-end malls, local markets, and city life.', locations: 'Dubai, Singapore, New York' },
  { id: 'city-break', emoji: '🌃', title: 'City Break', desc: 'Metropolitan energy, skylines, and world-class dining.', locations: 'Tokyo, New York, London' },
];
