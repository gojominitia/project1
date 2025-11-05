// src/utils/dummyData.js

// Simple dummy data for testing
export const userPosts = [
  {
    id: 1,
    user: {
      name: "Movie Lover",
      username: "@moviefan",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop",
      verified: true
    },
    content: {
      title: "Top 10 Superhero Movies of All Time 🎬",
      description: "After watching hundreds of superhero films, here's my definitive ranking. What do you think?",
      items: ["The Dark Knight", "Avengers: Endgame", "Spider-Man: No Way Home", "Black Panther", "Iron Man"],
      image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&h=400&fit=crop"
    },
    timestamp: "2 hours ago",
    stats: {
      likes: 1247,
      comments: 189,
      shares: 45,
      views: 2847
    },
    category: "movies",
    trending: true
  },
  {
    id: 2,
    user: {
      name: "Tech Guru",
      username: "@techguru",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
      verified: true
    },
    content: {
      title: "Best Programming Languages 2024 💻",
      description: "Based on job demand, community growth, and future potential. Disagree? Let's discuss!",
      items: ["Python", "JavaScript", "Rust", "Go", "TypeScript"],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop"
    },
    timestamp: "5 hours ago",
    stats: {
      likes: 892,
      comments: 156,
      shares: 32,
      views: 1892
    },
    category: "technology",
    trending: true
  },
  {
    id: 3,
    user: {
      name: "Gaming Expert",
      username: "@retrogamer",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      verified: false
    },
    content: {
      title: "Greatest Video Game Consoles Ever Made 🎮",
      description: "Nostalgia meets performance in this ultimate console ranking. Prepare for some hot takes!",
      items: ["PlayStation 2", "Nintendo Switch", "Xbox 360", "PlayStation 4", "Nintendo Entertainment System"],
      image: "https://images.unsplash.com/photo-1486572788966-cfd3df1f5b42?w=600&h=400&fit=crop"
    },
    timestamp: "1 day ago",
    stats: {
      likes: 567,
      comments: 203,
      shares: 28,
      views: 1567
    },
    category: "gaming",
    trending: false
  },
  {
    id: 4,
    user: {
      name: "Food Critic",
      username: "@foodieexpert",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      verified: true
    },
    content: {
      title: "Best Fast Food Chains Ranked 🍔",
      description: "Quality, taste, and value all considered. Some controversial picks here!",
      items: ["In-N-Out Burger", "Chick-fil-A", "Shake Shack", "Five Guys", "Wendy's"],
      image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600&h=400&fit=crop"
    },
    timestamp: "3 hours ago",
    stats: {
      likes: 1453,
      comments: 412,
      shares: 67,
      views: 3241
    },
    category: "food",
    trending: true
  },
  {
    id: 5,
    user: {
      name: "Music Maven",
      username: "@musiclover",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      verified: true
    },
    content: {
      title: "Greatest Rock Bands of All Time 🎸",
      description: "The legends that defined rock music. Fight me on this list!",
      items: ["The Beatles", "Led Zeppelin", "Pink Floyd", "Queen", "The Rolling Stones"],
      image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=600&h=400&fit=crop"
    },
    timestamp: "8 hours ago",
    stats: {
      likes: 2341,
      comments: 567,
      shares: 123,
      views: 5678
    },
    category: "music",
    trending: true
  },
  {
    id: 6,
    user: {
      name: "Travel Enthusiast",
      username: "@wanderlust",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop",
      verified: false
    },
    content: {
      title: "Must-Visit Cities in Europe 🌍",
      description: "Based on culture, food, architecture, and overall experience. Your thoughts?",
      items: ["Paris", "Rome", "Barcelona", "Amsterdam", "Prague"],
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop"
    },
    timestamp: "12 hours ago",
    stats: {
      likes: 1876,
      comments: 234,
      shares: 89,
      views: 4123
    },
    category: "travel",
    trending: false
  },
  {
    id: 7,
    user: {
      name: "Sports Analyst",
      username: "@sportsgeek",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop",
      verified: true
    },
    content: {
      title: "Greatest Basketball Players Ever 🏀",
      description: "Taking into account championships, stats, and impact on the game. Debate time!",
      items: ["Michael Jordan", "LeBron James", "Kobe Bryant", "Magic Johnson", "Larry Bird"],
      image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop"
    },
    timestamp: "6 hours ago",
    stats: {
      likes: 3421,
      comments: 891,
      shares: 234,
      views: 8934
    },
    category: "sports",
    trending: true
  },
  {
    id: 8,
    user: {
      name: "Book Nerd",
      username: "@booklover",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
      verified: false
    },
    content: {
      title: "Best Fantasy Book Series 📚",
      description: "Epic world-building and unforgettable characters. What's your #1?",
      items: ["The Lord of the Rings", "Harry Potter", "A Song of Ice and Fire", "The Wheel of Time", "The Stormlight Archive"],
      image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&h=400&fit=crop"
    },
    timestamp: "1 day ago",
    stats: {
      likes: 1234,
      comments: 345,
      shares: 78,
      views: 2890
    },
    category: "books",
    trending: false
  },
  {
    id: 9,
    user: {
      name: "Fitness Coach",
      username: "@fitpro",
      avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=150&h=150&fit=crop",
      verified: true
    },
    content: {
      title: "Best Exercises for Building Muscle 💪",
      description: "Compound movements that give you the most bang for your buck. Science-backed!",
      items: ["Deadlifts", "Squats", "Bench Press", "Pull-ups", "Overhead Press"],
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop"
    },
    timestamp: "4 hours ago",
    stats: {
      likes: 987,
      comments: 167,
      shares: 43,
      views: 2345
    },
    category: "fitness",
    trending: false
  },
  {
    id: 10,
    user: {
      name: "Car Enthusiast",
      username: "@petrolhead",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      verified: true
    },
    content: {
      title: "Most Iconic Sports Cars Ever 🏎️",
      description: "Design, performance, and cultural impact all matter. What would you add?",
      items: ["Porsche 911", "Ferrari F40", "Lamborghini Countach", "Chevrolet Corvette C2", "Nissan GT-R R34"],
      image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop"
    },
    timestamp: "9 hours ago",
    stats: {
      likes: 2156,
      comments: 423,
      shares: 156,
      views: 5234
    },
    category: "automotive",
    trending: true
  }
];

// Simple trending data
export const trendingSlides = [
  {
    id: 1,
    title: "Top 10 AI Tools 2024",
    category: "Technology",
    engagement: 95,
    posts: 1247,
    growth: "+15%",
    trend: "up",
    tags: ["ai", "technology", "innovation"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    description: "Everyone is talking about the latest AI tools that are changing how we work and create.",
    author: "@techlover",
    hot: true
  },
  {
    id: 2,
    title: "Marvel vs DC Universe Debate",
    category: "Entertainment",
    engagement: 92,
    posts: 1567,
    growth: "+18%",
    trend: "up",
    tags: ["marvel", "dc", "movies", "debate"],
    image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&h=400&fit=crop",
    description: "The eternal debate continues - which universe has better storytelling and characters?",
    author: "@moviefan",
    hot: true
  },
  {
    id: 3,
    title: "Best Gaming Setup 2024",
    category: "Gaming",
    engagement: 88,
    posts: 2341,
    growth: "+22%",
    trend: "up",
    tags: ["gaming", "setup", "pc", "console"],
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600&h=400&fit=crop",
    description: "Gamers are sharing their ultimate setups - from RGB lighting to dual monitor configs.",
    author: "@gamingpro",
    hot: true
  },
  {
    id: 4,
    title: "Healthy Meal Prep Ideas",
    category: "Food & Health",
    engagement: 85,
    posts: 1892,
    growth: "+12%",
    trend: "up",
    tags: ["food", "health", "mealprep", "fitness"],
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&h=400&fit=crop",
    description: "Weekly meal prep strategies that save time and keep you healthy.",
    author: "@healthyguru",
    hot: true
  },
  {
    id: 5,
    title: "Best Streaming Services",
    category: "Entertainment",
    engagement: 82,
    posts: 1456,
    growth: "+9%",
    trend: "up",
    tags: ["streaming", "netflix", "entertainment", "tv"],
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=600&h=400&fit=crop",
    description: "Which streaming platform offers the best value for your money in 2024?",
    author: "@streamwatcher",
    hot: false
  },
  {
    id: 6,
    title: "Budget Travel Destinations",
    category: "Travel",
    engagement: 79,
    posts: 1678,
    growth: "+14%",
    trend: "up",
    tags: ["travel", "budget", "destinations", "adventure"],
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop",
    description: "Amazing places you can visit without breaking the bank.",
    author: "@budgettraveler",
    hot: false
  },
  {
    id: 7,
    title: "Electric Vehicles Showdown",
    category: "Automotive",
    engagement: 87,
    posts: 2134,
    growth: "+19%",
    trend: "up",
    tags: ["ev", "tesla", "cars", "electric"],
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=400&fit=crop",
    description: "Comparing the latest electric vehicles - range, features, and value.",
    author: "@evfanatic",
    hot: true
  },
  {
    id: 8,
    title: "Best Productivity Apps",
    category: "Technology",
    engagement: 84,
    posts: 1789,
    growth: "+11%",
    trend: "up",
    tags: ["productivity", "apps", "workflow", "tools"],
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop",
    description: "Apps that actually boost your productivity without overwhelming you.",
    author: "@productivehacks",
    hot: false
  },
  {
    id: 9,
    title: "Home Workout Equipment",
    category: "Fitness",
    engagement: 81,
    posts: 1523,
    growth: "+10%",
    trend: "up",
    tags: ["fitness", "homeworkout", "equipment", "health"],
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop",
    description: "Essential gear for building an effective home gym on any budget.",
    author: "@homefitness",
    hot: false
  },
  {
    id: 10,
    title: "Sci-Fi Books You Must Read",
    category: "Books",
    engagement: 76,
    posts: 1345,
    growth: "+8%",
    trend: "up",
    tags: ["books", "scifi", "reading", "literature"],
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&h=400&fit=crop",
    description: "Mind-bending science fiction that will change how you see the future.",
    author: "@scifireader",
    hot: false
  }
];

// Simple featured rankings
export const featuredRankings = [
  {
    id: 1,
    title: "Superhero Movie Rankings",
    description: "Community ranked list of the best superhero films of all time",
    image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400&h=250&fit=crop",
    category: "Movies",
    votes: 2847,
    items: 10,
    author: "@movielover",
    verified: true,
    trending: true
  },
  {
    id: 2,
    title: "Programming Languages 2024",
    description: "Which languages are dominating the tech industry this year",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop",
    category: "Technology",
    votes: 1892,
    items: 8,
    author: "@techguru",
    verified: true,
    trending: true
  },
  {
    id: 3,
    title: "Best Pizza Styles",
    description: "From New York to Neapolitan - the ultimate pizza debate",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=250&fit=crop",
    category: "Food",
    votes: 3421,
    items: 7,
    author: "@pizzalover",
    verified: true,
    trending: true
  },
  {
    id: 4,
    title: "Streaming Services Ranked",
    description: "Best value, content library, and user experience compared",
    image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=400&h=250&fit=crop",
    category: "Entertainment",
    votes: 2134,
    items: 9,
    author: "@streamer",
    verified: false,
    trending: true
  },
  {
    id: 5,
    title: "Running Shoes for Athletes",
    description: "Tested by runners - comfort, durability, and performance",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=250&fit=crop",
    category: "Fitness",
    votes: 1567,
    items: 10,
    author: "@runner",
    verified: true,
    trending: false
  },
  {
    id: 6,
    title: "Video Game Soundtracks",
    description: "The most memorable music from gaming history",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=250&fit=crop",
    category: "Gaming",
    votes: 1978,
    items: 12,
    author: "@gamerscore",
    verified: true,
    trending: false
  },
  {
    id: 7,
    title: "Coffee Shop Chains",
    description: "Quality, atmosphere, and value - which one wins?",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=250&fit=crop",
    category: "Food",
    votes: 2456,
    items: 8,
    author: "@coffeesnob",
    verified: false,
    trending: true
  },
  {
    id: 8,
    title: "Sci-Fi TV Series",
    description: "Mind-bending shows that redefined the genre",
    image: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=400&h=250&fit=crop",
    category: "Television",
    votes: 1789,
    items: 10,
    author: "@scifitv",
    verified: true,
    trending: false
  },
  {
    id: 9,
    title: "Budget Travel Destinations",
    description: "Amazing places that won't empty your wallet",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=250&fit=crop",
    category: "Travel",
    votes: 3012,
    items: 15,
    author: "@budgettravel",
    verified: true,
    trending: true
  },
  {
    id: 10,
    title: "Wireless Earbuds 2024",
    description: "Sound quality, battery life, and features compared",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=250&fit=crop",
    category: "Technology",
    votes: 1645,
    items: 8,
    author: "@audiophile",
    verified: false,
    trending: false
  }
];

// Simple arguments data
export const argumentsData = [
  {
    id: 1,
    title: "Marvel vs DC: Best Universe?",
    description: "MCU has better continuity but DC has darker, more complex stories. What's your take?",
    user: {
      name: "Comic Fan",
      username: "@comicfan",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      verified: true
    },
    sides: [
      { 
        name: "Marvel",
        percentage: 52,
        color: 'bg-red-500',
        votes: 2840,
        arguments: ["Better character development", "Superior continuity", "More family-friendly"]
      },
      { 
        name: "DC",
        percentage: 48,
        color: 'bg-blue-500',
        votes: 2620,
        arguments: ["Darker stories", "More complex characters", "Better animation"]
      }
    ],
    timestamp: "2 hours ago",
    stats: {
      participants: 284,
      comments: 347,
      shares: 89,
      views: 15600
    },
    category: "Entertainment",
    tags: ["marvel", "dc", "movies", "comics"],
    trending: true,
    image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&h=400&fit=crop"
  },
  {
    id: 2,
    title: "iOS vs Android: Which is Better?",
    description: "Privacy and ecosystem vs customization and choice. The ultimate smartphone debate.",
    user: {
      name: "Tech Reviewer",
      username: "@techreviewer",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
      verified: true
    },
    sides: [
      { 
        name: "iOS",
        percentage: 47,
        color: 'bg-gray-800',
        votes: 3215,
        arguments: ["Better privacy", "Seamless ecosystem", "Longer software support"]
      },
      { 
        name: "Android",
        percentage: 53,
        color: 'bg-green-500',
        votes: 3628,
        arguments: ["More customization", "Better value", "Open source"]
      }
    ],
    timestamp: "5 hours ago",
    stats: {
      participants: 412,
      comments: 523,
      shares: 156,
      views: 22400
    },
    category: "Technology",
    tags: ["ios", "android", "smartphone", "mobile"],
    trending: true,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop"
  },
  {
    id: 3,
    title: "Console vs PC Gaming",
    description: "Simplicity and exclusives vs power and flexibility. Where do you play?",
    user: {
      name: "Gaming Pro",
      username: "@gamingpro",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      verified: true
    },
    sides: [
      { 
        name: "Console",
        percentage: 44,
        color: 'bg-blue-600',
        votes: 2987,
        arguments: ["Plug and play", "Exclusive games", "Couch gaming experience"]
      },
      { 
        name: "PC",
        percentage: 56,
        color: 'bg-orange-500',
        votes: 3801,
        arguments: ["Better graphics", "More game options", "Upgradeable"]
      }
    ],
    timestamp: "8 hours ago",
    stats: {
      participants: 356,
      comments: 678,
      shares: 234,
      views: 28900
    },
    category: "Gaming",
    tags: ["console", "pc", "gaming", "debate"],
    trending: true,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop"
  },
  {
    id: 4,
    title: "Coffee vs Tea: Ultimate Morning Drink",
    description: "Caffeine kick vs health benefits. What's your morning ritual?",
    user: {
      name: "Beverage Expert",
      username: "@drinkexpert",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      verified: false
    },
    sides: [
      { 
        name: "Coffee",
        percentage: 61,
        color: 'bg-amber-700',
        votes: 4521,
        arguments: ["Stronger caffeine", "Rich flavor", "Faster energy boost"]
      },
      { 
        name: "Tea",
        percentage: 39,
        color: 'bg-green-600',
        votes: 2889,
        arguments: ["More antioxidants", "Calmer energy", "More varieties"]
      }
    ],
    timestamp: "1 day ago",
    stats: {
      participants: 521,
      comments: 412,
      shares: 98,
      views: 19200
    },
    category: "Food & Drink",
    tags: ["coffee", "tea", "morning", "caffeine"],
    trending: false,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop"
  },
  {
    id: 5,
    title: "Book vs Movie Adaptations",
    description: "Original depth vs visual spectacle. Can movies ever capture the book?",
    user: {
      name: "Literature Lover",
      username: "@bookworm",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      verified: true
    },
    sides: [
      { 
        name: "Books",
        percentage: 68,
        color: 'bg-amber-600',
        votes: 5123,
        arguments: ["More detail", "Better character depth", "Use your imagination"]
      },
      { 
        name: "Movies",
        percentage: 32,
        color: 'bg-red-600',
        votes: 2411,
        arguments: ["Visual storytelling", "Shorter time commitment", "Great soundtracks"]
      }
    ],
    timestamp: "12 hours ago",
    stats: {
      participants: 467,
      comments: 534,
      shares: 123,
      views: 24500
    },
    category: "Entertainment",
    tags: ["books", "movies", "adaptations", "media"],
    trending: false,
    image: "https://images.unsplash.com/photo-1481653125770-b78c206c59d4?w=600&h=400&fit=crop"
  },
  {
    id: 6,
    title: "Remote Work vs Office: Future of Work",
    description: "Flexibility vs collaboration. What's the ideal work environment?",
    user: {
      name: "Career Coach",
      username: "@careercoach",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop",
      verified: true
    },
    sides: [
      { 
        name: "Remote",
        percentage: 58,
        color: 'bg-teal-500',
        votes: 4156,
        arguments: ["Work-life balance", "No commute", "Location freedom"]
      },
      { 
        name: "Office",
        percentage: 42,
        color: 'bg-indigo-600',
        votes: 3012,
        arguments: ["Better collaboration", "Clear boundaries", "Social interaction"]
      }
    ],
    timestamp: "6 hours ago",
    stats: {
      participants: 389,
      comments: 445,
      shares: 167,
      views: 18700
    },
    category: "Work & Career",
    tags: ["remote", "office", "work", "career"],
    trending: true,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop"
  },
  {
    id: 7,
    title: "Dogs vs Cats: Best Pet",
    description: "Loyalty and energy vs independence and low maintenance. Which is the perfect companion?",
    user: {
      name: "Pet Lover",
      username: "@petlover",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
      verified: false
    },
    sides: [
      { 
        name: "Dogs",
        percentage: 54,
        color: 'bg-yellow-600',
        votes: 3842,
        arguments: ["More loyal", "Better companions", "Force you to exercise"]
      },
      { 
        name: "Cats",
        percentage: 46,
        color: 'bg-purple-500',
        votes: 3274,
        arguments: ["More independent", "Lower maintenance", "Quieter"]
      }
    ],
    timestamp: "3 hours ago",
    stats: {
      participants: 445,
      comments: 612,
      shares: 201,
      views: 31200
    },
    category: "Lifestyle",
    tags: ["dogs", "cats", "pets", "animals"],
    trending: true,
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600&h=400&fit=crop"
  },
  {
    id: 8,
    title: "Electric vs Gas Cars",
    description: "Environmental impact vs convenience. The future of transportation.",
    user: {
      name: "Auto Expert",
      username: "@autoexpert",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop",
      verified: true
    },
    sides: [
      { 
        name: "Electric",
        percentage: 57,
        color: 'bg-green-500',
        votes: 3967,
        arguments: ["Zero emissions", "Lower running costs", "Better acceleration"]
      },
      { 
        name: "Gas",
        percentage: 43,
        color: 'bg-gray-700',
        votes: 2993,
        arguments: ["Longer range", "Faster refueling", "More charging stations"]
      }
    ],
    timestamp: "10 hours ago",
    stats: {
      participants: 398,
      comments: 487,
      shares: 145,
      views: 21300
    },
    category: "Automotive",
    tags: ["electric", "gas", "cars", "environment"],
    trending: true,
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=400&fit=crop"
  },
  {
    id: 9,
    title: "Spotify vs Apple Music",
    description: "Playlists and discovery vs sound quality and integration. Which streaming service wins?",
    user: {
      name: "Music Buff",
      username: "@musicbuff",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop",
      verified: true
    },
    sides: [
      { 
        name: "Spotify",
        percentage: 63,
        color: 'bg-green-600',
        votes: 4523,
        arguments: ["Better discovery", "More playlists", "Podcast integration"]
      },
      { 
        name: "Apple Music",
        percentage: 37,
        color: 'bg-rose-500',
        votes: 2657,
        arguments: ["Better sound quality", "Apple ecosystem", "Exclusive releases"]
      }
    ],
    timestamp: "7 hours ago",
    stats: {
      participants: 423,
      comments: 356,
      shares: 112,
      views: 17800
    },
    category: "Music",
    tags: ["spotify", "applemusic", "streaming", "music"],
    trending: false,
    image: "https://images.unsplash.com/photo-1611339555312-e607c8352fd7?w=600&h=400&fit=crop"
  },
  {
    id: 10,
    title: "Gym vs Home Workouts",
    description: "Equipment and motivation vs convenience and cost. Where do you get the best results?",
    user: {
      name: "Fitness Trainer",
      username: "@fitnesstrainer",
      avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=150&h=150&fit=crop",
      verified: true
    },
    sides: [
      { 
        name: "Gym",
        percentage: 51,
        color: 'bg-blue-600',
        votes: 3456,
        arguments: ["More equipment", "Social motivation", "Professional trainers"]
      },
      { 
        name: "Home",
        percentage: 49,
        color: 'bg-orange-500',
        votes: 3322,
        arguments: ["More convenient", "Saves money", "No waiting for equipment"]
      }
    ],
    timestamp: "4 hours ago",
    stats: {
      participants: 367,
      comments: 423,
      shares: 134,
      views: 19600
    },
    category: "Fitness",
    tags: ["gym", "home", "workout", "fitness"],
    trending: false,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop"
  }
];

// Add this to your src/utils/dummyData.js file

// Top Articles Data
export const topArticles = [
  {
    id: 1,
    title: "How to Create Engaging Rankings That Go Viral",
    description: "Learn the secrets behind creating rankings that capture attention and drive massive engagement from your audience.",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=250&fit=crop",
    category: "Tutorial",
    readTime: "5 min",
    views: "12.4K",
    likes: 892,
    date: "2 days ago",
    featured: true,
    url: "#",
    author: {
      name: "Content Expert",
      username: "@contentexpert",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
      verified: true
    }
  },
  {
    id: 2,
    title: "The Psychology Behind Viral Debates",
    description: "Understanding why certain topics spark massive discussions and how to frame your arguments for maximum impact.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
    category: "Psychology",
    readTime: "7 min",
    views: "8.7K",
    likes: 645,
    date: "3 days ago",
    featured: false,
    url: "#",
    author: {
      name: "Mind Analyst",
      username: "@mindanalyst",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      verified: true
    }
  },
  {
    id: 3,
    title: "Building Your Personal Brand Through Rankings",
    description: "Transform your online presence by creating thoughtful rankings that showcase your expertise and personality.",
    image: "https://images.unsplash.com/photo-1664575602554-2087b04935a5?w=400&h=250&fit=crop",
    category: "Branding",
    readTime: "6 min",
    views: "15.2K",
    likes: 1234,
    date: "1 day ago",
    featured: true,
    url: "#",
    author: {
      name: "Brand Builder",
      username: "@brandbuilder",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      verified: true
    }
  },
  {
    id: 4,
    title: "Top 10 Tools for Content Creators in 2024",
    description: "Essential tools and platforms that every content creator should be using to maximize their productivity and reach.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
    category: "Tools",
    readTime: "8 min",
    views: "21.8K",
    likes: 1876,
    date: "4 days ago",
    featured: false,
    url: "#",
    author: {
      name: "Tech Guru",
      username: "@techguru",
      avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop",
      verified: true
    }
  },
  {
    id: 5,
    title: "The Art of Writing Compelling Descriptions",
    description: "Master the skill of writing descriptions that hook readers and keep them engaged with your content.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=250&fit=crop",
    category: "Writing",
    readTime: "4 min",
    views: "9.3K",
    likes: 723,
    date: "5 days ago",
    featured: false,
    url: "#",
    author: {
      name: "Word Smith",
      username: "@wordsmith",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      verified: false
    }
  },
  {
    id: 6,
    title: "Community Engagement Strategies That Work",
    description: "Proven techniques to build an active community around your content and keep your audience coming back.",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=250&fit=crop",
    category: "Community",
    readTime: "9 min",
    views: "14.6K",
    likes: 956,
    date: "6 days ago",
    featured: true,
    url: "#",
    author: {
      name: "Community Manager",
      username: "@communitypro",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
      verified: true
    }
  },
  {
    id: 7,
    title: "Visual Storytelling Through Rankings",
    description: "How to use images, layouts, and design principles to tell compelling stories with your rankings.",
    image: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=400&h=250&fit=crop",
    category: "Design",
    readTime: "5 min",
    views: "11.2K",
    likes: 834,
    date: "2 days ago",
    featured: false,
    url: "#",
    author: {
      name: "Visual Artist",
      username: "@visualartist",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      verified: true
    }
  },
  {
    id: 8,
    title: "Monetizing Your Content Creation",
    description: "Various ways to turn your passion for creating rankings and debates into a sustainable income stream.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop",
    category: "Business",
    readTime: "10 min",
    views: "18.9K",
    likes: 1456,
    date: "1 week ago",
    featured: true,
    url: "#",
    author: {
      name: "Business Expert",
      username: "@businessexpert",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      verified: true
    }
  }
];