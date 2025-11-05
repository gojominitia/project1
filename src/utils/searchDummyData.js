// src/utils/searchDummyData.js
export const searchDummyData = {
  rankings: [
    {
      id: 1,
      title: "Top 10 Best Football Players 2024",
      description: "Ranking of the world's best football players based on performance, skills, and achievements in 2024. Voted by fans and experts worldwide.",
      category: "Sports",
      type: "ranking",
      totalPositions: 10,
      author: "@football_expert",
      createdAt: "2024-01-15",
      updatedAt: "2024-03-20",
      totalVotes: 125670,
      engagement: 95,
      tags: ["football", "soccer", "players", "sports", "fifa"],
      positions: [
        {
          position: 1,
          title: "Kylian Mbappé",
          description: "French forward known for incredible speed and goal-scoring ability. Currently playing for Paris Saint-Germain and captain of France national team. Won the World Cup in 2018 and Golden Boot in 2022.",
          why: "Exceptional speed, clinical finishing, and leadership qualities. Consistently performs in big matches.",
          images: [
            "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&h=400&fit=crop"
          ],
          votes: 15420,
          rating: 9.8,
          stats: {
            goals: 45,
            assists: 15,
            trophies: 12
          }
        },
        {
          position: 2,
          title: "Erling Haaland",
          description: "Norwegian striker with phenomenal goal-scoring record. Plays for Manchester City and known for his physical strength and finishing. Broke Premier League scoring record in debut season.",
          why: "Unmatched goal-scoring instinct, physical dominance, and aerial ability. Perfect modern striker.",
          images: [
            "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?w=400&h=400&fit=crop"
          ],
          votes: 14230,
          rating: 9.6,
          stats: {
            goals: 52,
            assists: 8,
            trophies: 8
          }
        },
        {
          position: 3,
          title: "Kevin De Bruyne",
          description: "Belgian midfielder renowned for his vision, passing, and playmaking abilities. Key player for Manchester City and considered one of the best midfielders of his generation.",
          why: "Exceptional vision, passing range, and technical ability. Controls the game tempo.",
          images: [],
          votes: 13850,
          rating: 9.5
        },
        {
          position: 4,
          title: "Lionel Messi",
          description: "Argentine legend with exceptional dribbling and playmaking skills. Inter Miami captain and World Cup winner. Eight-time Ballon d'Or winner with countless records.",
          why: "Technical genius, incredible dribbling, and playmaking. Most decorated player in history.",
          images: [
            "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop"
          ],
          votes: 13560,
          rating: 9.4
        },
        {
          position: 5,
          title: "Cristiano Ronaldo",
          description: "Portuguese superstar known for athleticism and goal-scoring. Currently playing for Al Nassr in Saudi Arabia. Five-time Ballon d'Or winner and Champions League legend.",
          why: "Incredible athleticism, goal-scoring record, and big-game mentality. True champion.",
          images: [
            "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=400&fit=crop"
          ],
          votes: 13210,
          rating: 9.3
        }
      ]
    },
    {
      id: 2,
      title: "Top Programming Languages 2024",
      description: "Most popular and in-demand programming languages for developers in 2024. Based on job demand, community growth, and future potential.",
      category: "Technology",
      type: "ranking",
      totalPositions: 15,
      author: "@tech_guru",
      createdAt: "2024-01-10",
      updatedAt: "2024-03-18",
      totalVotes: 189230,
      engagement: 92,
      tags: ["programming", "coding", "development", "tech", "software"],
      positions: [
        {
          position: 1,
          title: "Python",
          description: "Versatile language for web development, data science, AI, and automation. Known for simple syntax and extensive libraries like TensorFlow, Django, and Pandas.",
          why: "Easy to learn, huge community support, extensive libraries, and dominant in AI/ML fields.",
          images: [
            "https://images.unsplash.com/photo-1526379879527-8559ecfcaec0?w=400&h=400&fit=crop"
          ],
          votes: 28940,
          rating: 9.7,
          stats: {
            salary: "$120,000",
            demand: "Very High",
            learning: "Easy"
          }
        },
        {
          position: 2,
          title: "JavaScript",
          description: "Essential for web development. Runs in browsers and servers with Node.js. Foundation of modern web applications and frameworks like React, Vue, and Angular.",
          why: "Universal web language, huge ecosystem, real-time applications, and continuous evolution.",
          images: [
            "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=400&fit=crop"
          ],
          votes: 27560,
          rating: 9.6,
          stats: {
            salary: "$115,000",
            demand: "Very High",
            learning: "Medium"
          }
        },
        {
          position: 3,
          title: "Java",
          description: "Enterprise-level language used in large-scale applications, Android development, and banking systems. Known for stability and cross-platform compatibility.",
          why: "Enterprise stability, Android development, strong typing, and massive legacy codebase.",
          images: [],
          votes: 24560,
          rating: 9.3
        },
        {
          position: 4,
          title: "C++",
          description: "High-performance language for system programming, game development, and embedded systems. Used in Unreal Engine, Adobe software, and performance-critical applications.",
          why: "High performance, system-level access, game development, and embedded systems.",
          images: [],
          votes: 19870,
          rating: 9.1
        },
        {
          position: 5,
          title: "Go (Golang)",
          description: "Google's language designed for concurrency and scalability. Perfect for microservices, cloud applications, and high-performance networking.",
          why: "Excellent concurrency, fast compilation, simple syntax, and cloud-native focus.",
          images: [],
          votes: 18760,
          rating: 9.0
        }
      ]
    },
    {
      id: 3,
      title: "Best Smartphones 2024",
      description: "Top smartphones available in the market based on performance, camera quality, battery life, and overall value for money.",
      category: "Technology",
      type: "ranking",
      totalPositions: 10,
      author: "@tech_reviewer",
      createdAt: "2024-02-01",
      updatedAt: "2024-03-25",
      totalVotes: 134560,
      engagement: 90,
      tags: ["smartphones", "tech", "mobile", "gadgets", "phones"],
      positions: [
        {
          position: 1,
          title: "iPhone 15 Pro Max",
          description: "Apple's flagship with A17 Pro chip, titanium design, and advanced camera system. Features 5x optical zoom and powerful computational photography.",
          why: "Best performance, premium build quality, excellent camera system, and long software support.",
          images: [
            "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop",
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop"
          ],
          votes: 16780,
          rating: 9.5,
          stats: {
            price: "$1199",
            battery: "29h",
            camera: "48MP"
          }
        },
        {
          position: 2,
          title: "Samsung Galaxy S24 Ultra",
          description: "Android powerhouse with S Pen, Snapdragon 8 Gen 3, and AI features. Includes advanced zoom capabilities and bright display.",
          why: "S Pen integration, excellent display, versatile camera, and AI features.",
          images: [
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop"
          ],
          votes: 15430,
          rating: 9.4
        }
      ]
    },
    {
      id: 4,
      title: "Top Movies of All Time",
      description: "Greatest movies ever made based on critical acclaim, audience ratings, and cultural impact across generations.",
      category: "Entertainment",
      type: "ranking",
      totalPositions: 20,
      author: "@film_critic",
      createdAt: "2024-01-08",
      updatedAt: "2024-03-15",
      totalVotes: 156780,
      engagement: 88,
      tags: ["movies", "cinema", "films", "hollywood", "entertainment"],
      positions: [
        {
          position: 1,
          title: "The Godfather",
          description: "Francis Ford Coppola's masterpiece about the Corleone crime family. Won three Academy Awards and revolutionized crime drama genre.",
          why: "Perfect storytelling, iconic performances, masterful direction, and cultural impact.",
          images: [
            "https://images.unsplash.com/photo-1489599809505-7c8e1c8bfc15?w=400&h=400&fit=crop"
          ],
          votes: 19870,
          rating: 9.9
        },
        {
          position: 2,
          title: "The Shawshank Redemption",
          description: "Story of hope and friendship in prison. Consistently ranked as the best movie on IMDB and beloved by audiences worldwide.",
          why: "Powerful storytelling, emotional depth, and timeless message of hope.",
          images: [],
          votes: 19540,
          rating: 9.8
        }
      ]
    },
    {
      id: 5,
      title: "Best Video Games 2024",
      description: "Top video games across all platforms based on gameplay, graphics, story, and user ratings. Includes both new releases and timeless classics.",
      category: "Gaming",
      type: "ranking",
      totalPositions: 25,
      author: "@gaming_expert",
      createdAt: "2024-01-05",
      updatedAt: "2024-03-22",
      totalVotes: 112340,
      engagement: 87,
      tags: ["gaming", "video games", "rpg", "console", "pc gaming"],
      positions: [
        {
          position: 1,
          title: "Baldur's Gate 3",
          description: "Critically acclaimed RPG with deep storytelling and tactical combat. Won multiple Game of the Year awards for its player freedom and narrative depth.",
          why: "Unprecedented player freedom, deep RPG mechanics, excellent writing, and replay value.",
          images: [
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop"
          ],
          votes: 14320,
          rating: 9.8
        }
      ]
    },
    {
      id: 6,
      title: "Top Websites on the Internet",
      description: "Most useful, popular, and influential websites that shape our digital experience. Based on traffic, utility, and cultural impact.",
      category: "Technology",
      type: "ranking",
      totalPositions: 50,
      author: "@web_expert",
      createdAt: "2024-02-15",
      updatedAt: "2024-03-28",
      totalVotes: 98760,
      engagement: 85,
      tags: ["websites", "internet", "web", "technology", "digital"],
      positions: [
        {
          position: 1,
          title: "Google",
          description: "World's most popular search engine and technology company. Provides search, email, cloud storage, and numerous other services that power the modern internet.",
          why: "Essential search functionality, reliable services, innovation, and global accessibility.",
          images: [],
          votes: 28760,
          rating: 9.9
        },
        {
          position: 2,
          title: "YouTube",
          description: "Largest video sharing platform with billions of users. Source of entertainment, education, and community for people worldwide.",
          why: "Massive content library, free access, educational value, and creator ecosystem.",
          images: [],
          votes: 26540,
          rating: 9.7
        },
        {
          position: 3,
          title: "Wikipedia",
          description: "Free encyclopedia written and maintained by volunteers. One of the most reliable sources of information with millions of articles in multiple languages.",
          why: "Free knowledge, reliable information, non-profit model, and global collaboration.",
          images: [],
          votes: 24320,
          rating: 9.6
        },
        {
          position: 4,
          title: "Amazon",
          description: "Largest e-commerce platform offering everything from products to cloud services. Revolutionized online shopping and digital services.",
          why: "Convenient shopping, vast selection, fast delivery, and AWS cloud services.",
          images: [],
          votes: 22890,
          rating: 9.4
        }
      ]
    },
    {
      id: 7,
      title: "Best Anime Series of All Time",
      description: "Greatest anime series based on storytelling, animation quality, character development, and cultural impact across different generations.",
      category: "Entertainment",
      type: "ranking",
      totalPositions: 30,
      author: "@anime_expert",
      createdAt: "2024-01-20",
      updatedAt: "2024-03-24",
      totalVotes: 87650,
      engagement: 91,
      tags: ["anime", "japan", "animation", "series", "entertainment"],
      positions: [
        {
          position: 1,
          title: "Attack on Titan",
          description: "Epic dark fantasy series about humanity's struggle against giant humanoid creatures. Known for complex storytelling and philosophical themes.",
          why: "Complex narrative, stunning animation, deep themes, and character development.",
          images: [],
          votes: 18760,
          rating: 9.8
        },
        {
          position: 2,
          title: "Fullmetal Alchemist: Brotherhood",
          description: "Story of two brothers seeking the Philosopher's Stone to restore their bodies. Perfect blend of action, drama, and philosophical depth.",
          why: "Perfect storytelling, character arcs, emotional depth, and satisfying conclusion.",
          images: [],
          votes: 17650,
          rating: 9.7
        }
      ]
    }
  ],

  // Enhanced search with better keyword matching
  searchRankings: function(query) {
    const searchTerms = query.toLowerCase().split(' ');
    const searchWords = query.toLowerCase();
    
    return this.rankings.filter(ranking => {
      const searchText = (
        ranking.title + ' ' + 
        ranking.description + ' ' + 
        ranking.category + ' ' + 
        ranking.tags.join(' ') + ' ' +
        ranking.positions.map(p => p.title + ' ' + p.description).join(' ')
      ).toLowerCase();

      // Exact phrase matching for better results
      const hasExactMatch = searchText.includes(searchWords);
      const hasAllTerms = searchTerms.every(term => searchText.includes(term));
      const hasAnyTerm = searchTerms.some(term => searchText.includes(term));

      return hasExactMatch || hasAllTerms || hasAnyTerm;
    }).sort((a, b) => {
      // Prioritize exact matches
      const aTitle = a.title.toLowerCase();
      const bTitle = b.title.toLowerCase();
      
      if (aTitle.includes(searchWords) && !bTitle.includes(searchWords)) return -1;
      if (!aTitle.includes(searchWords) && bTitle.includes(searchWords)) return 1;
      
      // Then by engagement and votes
      return b.totalVotes - a.totalVotes;
    });
  },

  findRankingByPosition: function(rankingId, positionQuery) {
    const ranking = this.rankings.find(r => r.id === rankingId);
    if (!ranking) return null;

    // Extract position numbers from query
    const positionMatch = positionQuery.match(/\d+/);
    if (positionMatch) {
      const position = parseInt(positionMatch[0]);
      if (position >= 1 && position <= ranking.totalPositions) {
        const pos = ranking.positions.find(p => p.position === position);
        return pos ? {
          ranking: ranking,
          position: pos,
          allPositions: ranking.positions
        } : null;
      }
    }

    // Handle text positions
    const textPositions = {
      'first': 1, '1st': 1, 'one': 1, 'best': 1, 'top': 1,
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
      const pos = ranking.positions.find(p => p.position === textPosition);
      return pos ? {
        ranking: ranking,
        position: pos,
        allPositions: ranking.positions
      } : null;
    }

    return null;
  },

  getRankingById: function(id) {
    return this.rankings.find(ranking => ranking.id === id);
  },

  getTrendingRankings: function() {
    return this.rankings
      .sort((a, b) => b.totalVotes - a.totalVotes)
      .slice(0, 6);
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
      'Sports': '⚽',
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
  },

  // Quick search suggestions
  getQuickSearches: function() {
    return [
      'best programming language',
      'top football players',
      'best smartphones 2024',
      'greatest movies',
      '4th best websites',
      'best anime series',
      'top video games',
      'best tv shows',
      'top restaurants',
      'best cars 2024'
    ];
  }
};

export default searchDummyData;