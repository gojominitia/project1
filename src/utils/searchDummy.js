// src/utils/searchDummy.js

export const searchDummyData = {
  rankings: [
    {
      id: 1,
      title: "Top 10 Best Football Players 2024",
      description: "Ranking of the world's best football players based on performance, skills, and achievements in 2024",
      category: "Sports",
      type: "ranking",
      totalPositions: 10,
      positions: [
        {
          position: 1,
          title: "Kylian Mbappé",
          description: "French forward known for incredible speed and goal-scoring ability. Currently playing for Paris Saint-Germain and captain of France national team.",
          image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&h=400&fit=crop",
          votes: 15420,
          rating: 9.8
        },
        {
          position: 2,
          title: "Erling Haaland",
          description: "Norwegian striker with phenomenal goal-scoring record. Plays for Manchester City and known for his physical strength and finishing.",
          image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&h=400&fit=crop",
          votes: 14230,
          rating: 9.6
        },
        {
          position: 3,
          title: "Kevin De Bruyne",
          description: "Belgian midfielder renowned for his vision, passing, and playmaking abilities. Key player for Manchester City.",
          image: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=400&h=400&fit=crop",
          votes: 13850,
          rating: 9.5
        },
        {
          position: 4,
          title: "Lionel Messi",
          description: "Argentine legend with exceptional dribbling and playmaking skills. Inter Miami captain and World Cup winner.",
          image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop",
          votes: 13560,
          rating: 9.4
        },
        {
          position: 5,
          title: "Cristiano Ronaldo",
          description: "Portuguese superstar known for athleticism and goal-scoring. Currently playing for Al Nassr in Saudi Arabia.",
          image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=400&fit=crop",
          votes: 13210,
          rating: 9.3
        },
        {
          position: 6,
          title: "Virgil van Dijk",
          description: "Dutch defender and Liverpool captain known for defensive prowess and leadership skills.",
          image: "https://images.unsplash.com/photo-1552667466-07770ae110d0?w=400&h=400&fit=crop",
          votes: 12890,
          rating: 9.2
        },
        {
          position: 7,
          title: "Mohamed Salah",
          description: "Egyptian winger famous for speed and goal-scoring. Key player for Liverpool FC.",
          image: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=400&h=400&fit=crop",
          votes: 12540,
          rating: 9.1
        },
        {
          position: 8,
          title: "Harry Kane",
          description: "English striker known for clinical finishing. Bayern Munich's main attacker and England captain.",
          image: "https://images.unsplash.com/photo-1552667466-4b6c53c59edd?w=400&h=400&fit=crop",
          votes: 12230,
          rating: 9.0
        },
        {
          position: 9,
          title: "Karim Benzema",
          description: "French striker with excellent technical skills. Currently playing for Al Ittihad.",
          image: "https://images.unsplash.com/photo-1552667466-4b6c53c59edd?w=400&h=400&fit=crop",
          votes: 11980,
          rating: 8.9
        },
        {
          position: 10,
          title: "Robert Lewandowski",
          description: "Polish striker known for positioning and finishing. Barcelona's main forward.",
          image: "https://images.unsplash.com/photo-1552667466-4b6c53c59edd?w=400&h=400&fit=crop",
          votes: 11760,
          rating: 8.8
        }
      ],
      author: "@football_expert",
      createdAt: "2024-01-15",
      totalVotes: 125670,
      engagement: 95,
      tags: ["football", "soccer", "players", "sports"]
    },
    {
      id: 2,
      title: "Top 10 Programming Languages 2024",
      description: "Most popular and in-demand programming languages for developers in 2024",
      category: "Technology",
      type: "ranking",
      totalPositions: 10,
      positions: [
        {
          position: 1,
          title: "Python",
          description: "Versatile language for web development, data science, AI, and automation. Known for simple syntax and extensive libraries.",
          image: "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?w=400&h=400&fit=crop",
          votes: 28940,
          rating: 9.7
        },
        {
          position: 2,
          title: "JavaScript",
          description: "Essential for web development. Runs in browsers and servers with Node.js. Foundation of modern web applications.",
          image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=400&fit=crop",
          votes: 27560,
          rating: 9.6
        },
        // ... more positions for programming languages
      ],
      author: "@tech_guru",
      createdAt: "2024-01-10",
      totalVotes: 189230,
      engagement: 92,
      tags: ["programming", "coding", "development", "tech"]
    },
    {
      id: 3,
      title: "Top 10 Movies of All Time",
      description: "Greatest movies ever made based on critical acclaim and audience ratings",
      category: "Entertainment",
      type: "ranking",
      totalPositions: 10,
      positions: [
        {
          position: 1,
          title: "The Godfather",
          description: "Francis Ford Coppola's masterpiece about the Corleone crime family. Won three Academy Awards.",
          image: "https://images.unsplash.com/photo-1489599809505-7c8e1c8bfc15?w=400&h=400&fit=crop",
          votes: 19870,
          rating: 9.9
        },
        {
          position: 2,
          title: "The Shawshank Redemption",
          description: "Story of hope and friendship in prison. Consistently ranked as the best movie on IMDB.",
          image: "https://images.unsplash.com/photo-1489599809505-7c8e1c8bfc15?w=400&h=400&fit=crop",
          votes: 19540,
          rating: 9.8
        },
        // ... more positions for movies
      ],
      author: "@film_critic",
      createdAt: "2024-01-08",
      totalVotes: 156780,
      engagement: 88,
      tags: ["movies", "cinema", "films", "hollywood"]
    },
    {
      id: 4,
      title: "Top 10 Smartphones 2024",
      description: "Best smartphones available in the market based on performance, camera, and value",
      category: "Technology",
      type: "ranking",
      totalPositions: 10,
      positions: [
        {
          position: 1,
          title: "iPhone 15 Pro Max",
          description: "Apple's flagship with A17 Pro chip, titanium design, and advanced camera system.",
          image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop",
          votes: 16780,
          rating: 9.5
        },
        {
          position: 2,
          title: "Samsung Galaxy S24 Ultra",
          description: "Android powerhouse with S Pen, Snapdragon 8 Gen 3, and AI features.",
          image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
          votes: 15430,
          rating: 9.4
        },
        // ... more positions for smartphones
      ],
      author: "@tech_reviewer",
      createdAt: "2024-01-12",
      totalVotes: 134560,
      engagement: 90,
      tags: ["smartphones", "tech", "mobile", "gadgets"]
    },
    {
      id: 5,
      title: "Top 10 Video Games 2024",
      description: "Best video games across all platforms based on gameplay, graphics, and user ratings",
      category: "Gaming",
      type: "ranking",
      totalPositions: 10,
      positions: [
        {
          position: 1,
          title: "Baldur's Gate 3",
          description: "Critically acclaimed RPG with deep storytelling and tactical combat.",
          image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop",
          votes: 14320,
          rating: 9.8
        },
        {
          position: 2,
          title: "The Legend of Zelda: Tears of the Kingdom",
          description: "Nintendo's masterpiece with innovative gameplay and vast open world.",
          image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop",
          votes: 13890,
          rating: 9.7
        },
        // ... more positions for games
      ],
      author: "@gaming_expert",
      createdAt: "2024-01-05",
      totalVotes: 112340,
      engagement: 87,
      tags: ["gaming", "video games", "rpg", "console"]
    }
  ],

  // Helper functions for search functionality
  searchRankings: function(query) {
    const searchTerms = query.toLowerCase().split(' ');
    
    return this.rankings.filter(ranking => {
      const searchText = (
        ranking.title + ' ' + 
        ranking.description + ' ' + 
        ranking.category + ' ' + 
        ranking.tags.join(' ')
      ).toLowerCase();

      return searchTerms.some(term => searchText.includes(term));
    });
  },

  findRankingByPosition: function(rankingId, positionQuery) {
    const ranking = this.rankings.find(r => r.id === rankingId);
    if (!ranking) return null;

    // Extract position numbers from query (e.g., "1st", "first", "position 1")
    const positionMatch = positionQuery.match(/\d+/);
    if (positionMatch) {
      const position = parseInt(positionMatch[0]);
      if (position >= 1 && position <= ranking.totalPositions) {
        return {
          ranking: ranking,
          position: ranking.positions.find(p => p.position === position),
          allPositions: ranking.positions
        };
      }
    }

    // Handle text positions (first, second, etc.)
    const textPositions = {
      'first': 1, '1st': 1, 'one': 1,
      'second': 2, '2nd': 2, 'two': 2,
      'third': 3, '3rd': 3, 'three': 3,
      'fourth': 4, '4th': 4, 'four': 4,
      'fifth': 5, '5th': 5, 'five': 5,
      'sixth': 6, '6th': 6, 'six': 6,
      'seventh': 7, '7th': 7, 'seven': 7,
      'eighth': 8, '8th': 8, 'eight': 8,
      'ninth': 9, '9th': 9, 'nine': 9,
      'tenth': 10, '10th': 10, 'ten': 10
    };

    const textPosition = textPositions[positionQuery.toLowerCase()];
    if (textPosition && textPosition <= ranking.totalPositions) {
      return {
        ranking: ranking,
        position: ranking.positions.find(p => p.position === textPosition),
        allPositions: ranking.positions
      };
    }

    return null;
  },

  getRankingById: function(id) {
    return this.rankings.find(ranking => ranking.id === id);
  },

  getTrendingRankings: function() {
    return this.rankings
      .sort((a, b) => b.totalVotes - a.totalVotes)
      .slice(0, 5);
  },

  getCategories: function() {
    const categories = [...new Set(this.rankings.map(r => r.category))];
    return categories.map(category => ({
      name: category,
      count: this.rankings.filter(r => r.category === category).length,
      icon: this.getCategoryIcon(category)
    }));
  },

  getCategoryIcon: function(category) {
    const icons = {
      'Sports': '🏆',
      'Technology': '💻',
      'Entertainment': '🎬',
      'Gaming': '🎮',
      'Music': '🎵',
      'Food': '🍕',
      'Travel': '✈️',
      'Books': '📚',
      'Science': '🔬',
      'Business': '💼'
    };
    return icons[category] || '📊';
  }
};

export default searchDummyData;