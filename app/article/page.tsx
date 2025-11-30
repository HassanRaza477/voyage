"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Calendar, User, Clock, ArrowRight, Share2, Bookmark, Eye, ChevronDown } from 'lucide-react';

interface Article {
  id: number;
  imageUrl: string;
  altText: string;
  date: string;
  author: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  views: number;
  tags: string[];
  featured?: boolean;
}

const ArticlesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedArticles, setSavedArticles] = useState<number[]>([]);
  const [displayCount, setDisplayCount] = useState(6); // Initial articles to show (excluding featured)
  const articlesPerLoad = 6; // How many articles to load each time

  // Categories
  const categories = ['All', 'Travel Tips', 'Destinations', 'Adventure', 'Culture', 'Food', 'Budget Travel', 'Luxury'];

  // Full articles data
  const allArticles: Article[] = [
    {
      id: 1,
      imageUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=500&fit=crop&q=80",
      altText: "African safari with wildlife",
      date: "April 06 2023",
      author: "Ali Tuftan",
      title: "Kenya vs Tanzania Safari: The Better African Safari Experience",
      category: "Destinations",
      excerpt: "Discover the ultimate African safari experience as we compare Kenya and Tanzania's wildlife, landscapes, and cultural experiences to help you choose your perfect adventure.",
      readTime: "8 min read",
      views: 1247,
      tags: ["Safari", "Africa", "Wildlife", "Travel Guide"],
      featured: true
    },
    {
      id: 2,
      imageUrl: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&h=500&fit=crop&q=80",
      altText: "Beautiful mountain landscape",
      date: "April 07 2023",
      author: "Emily Johnson",
      title: "Top 10 Hidden Gems in the Swiss Alps You Must Visit",
      category: "Adventure",
      excerpt: "Explore the lesser-known treasures of the Swiss Alps beyond the popular tourist spots. From secluded villages to breathtaking trails.",
      readTime: "6 min read",
      views: 892,
      tags: ["Mountains", "Switzerland", "Hiking", "Adventure"]
    },
    {
      id: 3,
      imageUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=500&fit=crop&q=80",
      altText: "Japanese temple in autumn",
      date: "April 08 2023",
      author: "Maxwell Rhodes",
      title: "The Ultimate Japan Travel Guide: From Tokyo to Kyoto",
      category: "Culture",
      excerpt: "Your comprehensive guide to experiencing Japan's unique blend of ancient traditions and modern innovation. Tips for temples, food, and transportation.",
      readTime: "12 min read",
      views: 1563,
      tags: ["Japan", "Culture", "Temples", "Food"]
    },
    {
      id: 4,
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop&q=80",
      altText: "Street food market in Thailand",
      date: "April 09 2023",
      author: "Sarah Chen",
      title: "Southeast Asia Street Food Tour: A Culinary Adventure",
      category: "Food",
      excerpt: "Embark on a mouth-watering journey through the street food markets of Thailand, Vietnam, and Malaysia. Must-try dishes and local secrets.",
      readTime: "10 min read",
      views: 2034,
      tags: ["Food", "Street Food", "Asia", "Culinary"]
    },
    {
      id: 5,
      imageUrl: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=500&fit=crop&q=80",
      altText: "Travel packing essentials",
      date: "April 10 2023",
      author: "David Park",
      title: "Smart Packing: How to Travel with Only Carry-On Luggage",
      category: "Travel Tips",
      excerpt: "Learn the art of minimalist packing and travel lighter. Our proven techniques will help you pack everything you need in one small bag.",
      readTime: "5 min read",
      views: 3120,
      tags: ["Packing", "Travel Tips", "Minimalist", "How-to"]
    },
    {
      id: 6,
      imageUrl: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=800&h=500&fit=crop&q=80",
      altText: "Luxury resort in Maldives",
      date: "April 11 2023",
      author: "Lisa Wang",
      title: "Luxury Travel on a Budget: Secrets to Affordable Luxury",
      category: "Budget Travel",
      excerpt: "Discover how to experience luxury travel without breaking the bank. Insider tips on upgrades, deals, and hidden luxury experiences.",
      readTime: "7 min read",
      views: 1789,
      tags: ["Luxury", "Budget", "Tips", "Hotels"]
    },
    {
      id: 7,
      imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=500&fit=crop&q=80",
      altText: "Tropical beach paradise",
      date: "April 12 2023",
      author: "Carlos Rodriguez",
      title: "Digital Nomad Life: Best Cities for Remote Work in 2024",
      category: "Travel Tips",
      excerpt: "The ultimate guide to the best cities for digital nomads. Internet speed, cost of living, community, and quality of life compared.",
      readTime: "9 min read",
      views: 2678,
      tags: ["Digital Nomad", "Remote Work", "Cities", "Lifestyle"]
    },
    {
      id: 8,
      imageUrl: "https://images.unsplash.com/photo-1552465011-bf9c683aef12?w=800&h=500&fit=crop&q=80",
      altText: "Ancient ruins in Greece",
      date: "April 13 2023",
      author: "Maria Santos",
      title: "Historical Wonders: Exploring Ancient Civilizations",
      category: "Culture",
      excerpt: "Journey through time as we explore the most fascinating ancient sites around the world and their incredible stories.",
      readTime: "11 min read",
      views: 1456,
      tags: ["History", "Ancient", "Culture", "Archaeology"]
    },
    // Additional articles for load more functionality
    {
      id: 9,
      imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=500&fit=crop&q=80",
      altText: "Northern lights in Norway",
      date: "April 14 2023",
      author: "Alex Thompson",
      title: "Chasing the Northern Lights: Best Places and Times",
      category: "Adventure",
      excerpt: "A complete guide to witnessing the magical aurora borealis. From Norway to Iceland, find the perfect spot for this bucket list experience.",
      readTime: "7 min read",
      views: 1890,
      tags: ["Northern Lights", "Aurora", "Norway", "Bucket List"]
    },
    {
      id: 10,
      imageUrl: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=800&h=500&fit=crop&q=80",
      altText: "Italian coastline",
      date: "April 15 2023",
      author: "Sophia Martinez",
      title: "Italian Coastal Towns: Beyond the Amalfi Coast",
      category: "Destinations",
      excerpt: "Discover the hidden coastal gems of Italy that offer stunning views without the crowds of popular tourist destinations.",
      readTime: "8 min read",
      views: 1678,
      tags: ["Italy", "Coastal", "Hidden Gems", "Mediterranean"]
    },
    {
      id: 11,
      imageUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=500&fit=crop&q=80",
      altText: "Cooking class in Italy",
      date: "April 16 2023",
      author: "James Wilson",
      title: "Culinary Tourism: Learning to Cook Like a Local",
      category: "Food",
      excerpt: "How cooking classes abroad can transform your travel experience and connect you with local culture through food.",
      readTime: "6 min read",
      views: 1345,
      tags: ["Cooking", "Local Culture", "Food Tourism", "Experiences"]
    },
    {
      id: 12,
      imageUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=500&fit=crop&q=80",
      altText: "Backpacking in mountains",
      date: "April 17 2023",
      author: "Ryan Cooper",
      title: "Solo Travel: Tips for Your First Solo Adventure",
      category: "Travel Tips",
      excerpt: "Everything you need to know about traveling alone safely and making the most of your solo journey around the world.",
      readTime: "9 min read",
      views: 2234,
      tags: ["Solo Travel", "Safety", "Adventure", "Tips"]
    }
  ];

  // Filter articles based on category and search
  const filteredArticles = allArticles.filter(article => {
    const categoryMatch = activeCategory === 'All' || article.category === activeCategory;
    const searchMatch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return categoryMatch && searchMatch;
  });

  // Get featured article (first featured article or first article)
  const featuredArticle = filteredArticles.find(article => article.featured) || filteredArticles[0];
  
  // Get regular articles (excluding featured article)
  const regularArticles = filteredArticles.filter(article => article.id !== featuredArticle?.id);
  
  // Articles to display (regular articles only)
  const displayedArticles = regularArticles.slice(0, displayCount);
  
  // Check if there are more articles to load
  const hasMoreArticles = displayCount < regularArticles.length;

  // Load more function - FIXED
  const loadMoreArticles = () => {
    setDisplayCount(prev => prev + articlesPerLoad);
  };

  // Reset display count when filters change
  useEffect(() => {
    setDisplayCount(6);
  }, [activeCategory, searchQuery]);

  // Popular articles (sidebar) - always show first 4 from all articles
  const popularArticles = allArticles.slice(0, 4);

  const toggleSaveArticle = (articleId: number) => {
    setSavedArticles(prev =>
      prev.includes(articleId)
        ? prev.filter(id => id !== articleId)
        : [...prev, articleId]
    );
  };

  const FeaturedArticleCard: React.FC<{ article: Article }> = ({ article }) => (
    <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group">
      <div className="relative h-80 overflow-hidden">
        <img
          src={article.imageUrl}
          alt={article.altText}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        {/* Featured Badge */}
        <div className="absolute top-6 left-6">
          <span className="bg-[#EB662B] text-white text-sm font-semibold px-4 py-2 rounded-full">
            Featured Article
          </span>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-3 py-1 rounded-full mb-4">
            {article.category}
          </span>
          <h2 className="text-3xl font-bold mb-4 leading-tight">{article.title}</h2>
          <p className="text-lg opacity-90 mb-4 line-clamp-2">{article.excerpt}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center">
                <User className="w-4 h-4 mr-1" />
                {article.author}
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                {article.date}
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                {article.readTime}
              </div>
            </div>
            <Link 
              href={`/articles/${article.id}`}
              className="flex items-center bg-[#EB662B] text-white px-6 py-3 rounded-lg hover:bg-[#d3551e] transition-colors font-semibold group-hover:translate-x-1 transition-transform duration-300"
            >
              Read Full Article
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );

  const ArticleCard: React.FC<{ article: Article }> = ({ article }) => {
    const [imgError, setImgError] = React.useState(false);

    return (
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
        {/* Image Container */}
        <div className="relative h-60 overflow-hidden">
          <img
            src={imgError ? `https://via.placeholder.com/800x500/4F46E5/FFFFFF?text=${encodeURIComponent(article.title)}` : article.imageUrl}
            alt={article.altText}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
          />
          
          {/* Category Badge */}
          <span className="absolute top-4 left-4 bg-white text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
            {article.category}
          </span>

          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex space-x-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleSaveArticle(article.id);
              }}
              className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
                savedArticles.includes(article.id)
                  ? 'bg-red-500 text-white'
                  : 'bg-white/90 text-gray-600 hover:bg-white'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${savedArticles.includes(article.id) ? 'fill-current' : ''}`} />
            </button>
            <button 
              className="p-2 rounded-full bg-white/90 text-gray-600 hover:bg-white backdrop-blur-sm transition-all duration-300"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6">
          {/* Meta Information */}
          <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
            <div className="flex items-center">
              <User className="w-4 h-4 mr-1" />
              {article.author}
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              {article.date}
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {article.readTime}
            </div>
            <div className="flex items-center">
              <Eye className="w-4 h-4 mr-1" />
              {article.views}
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-[#EB662B] transition-colors duration-200 mb-3">
            {article.title}
          </h3>

          {/* Excerpt */}
          <p className="text-gray-600 mb-4 line-clamp-2">
            {article.excerpt}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {article.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                #{tag}
              </span>
            ))}
          </div>

          {/* Read More */}
          <Link 
            href={`/articles/${article.id}`}
            className="flex items-center text-[#EB662B] font-semibold text-sm group-hover:translate-x-1 transition-transform duration-300"
          >
            Read more
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    );
  };

  const PopularArticleCard: React.FC<{ article: Article; index: number }> = ({ article, index }) => (
    <Link href={`/articles/${article.id}`} className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors group">
      <div className="flex-shrink-0 w-16 h-16 bg-gray-200 rounded-lg overflow-hidden">
        <img
          src={article.imageUrl}
          alt={article.altText}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-[#EB662B] transition-colors">
          {article.title}
        </h4>
        <p className="text-xs text-gray-500 mt-1">{article.date}</p>
      </div>
      <div className="flex-shrink-0 w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs font-bold text-gray-600">
        {index + 1}
      </div>
    </Link>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Improved Header Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white py-20">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Travel <span className="text-[#EB662B]">Articles</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 text-gray-200">
            Discover amazing travel stories, expert tips, and comprehensive guides from our experienced writers around the world
          </p>
          
          {/* Enhanced Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search articles, destinations, or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-[#EB662B] focus:border-transparent outline-none text-white placeholder-gray-300"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2 text-[#EB662B]">{allArticles.length}+</div>
              <div className="text-gray-300">Articles</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2 text-[#EB662B]">15+</div>
              <div className="text-gray-300">Countries Covered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2 text-[#EB662B]">50K+</div>
              <div className="text-gray-300">Readers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content */}
            <div className="lg:w-3/4">
              {/* Categories */}
              <div className="flex flex-wrap gap-3 mb-8">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                      activeCategory === category
                        ? 'bg-[#EB662B] text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Featured Article - Only show if there are filtered articles */}
              {filteredArticles.length > 0 && featuredArticle && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Article</h2>
                  <FeaturedArticleCard article={featuredArticle} />
                </div>
              )}

              {/* Articles Grid */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {activeCategory === 'All' ? 'All Articles' : `${activeCategory} Articles`}
                    <span className="text-lg font-normal text-gray-500 ml-2">
                      ({filteredArticles.length} articles)
                    </span>
                  </h2>
                  <span className="text-gray-500">
                    Showing {displayedArticles.length + (featuredArticle ? 1 : 0)} of {filteredArticles.length} articles
                  </span>
                </div>

                {filteredArticles.length > 0 ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {displayedArticles.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                      ))}
                    </div>

                    {/* Load More Button - FIXED */}
                    {hasMoreArticles && (
                      <div className="text-center mt-12">
                        <button 
                          onClick={loadMoreArticles}
                          className="bg-[#EB662B] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[#d3551e] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center mx-auto group"
                        >
                          Load More Articles
                          <ChevronDown className="w-5 h-5 ml-2 transform group-hover:translate-y-1 transition-transform duration-300" />
                        </button>
                        <p className="text-gray-500 text-sm mt-3">
                          Showing {displayedArticles.length + (featuredArticle ? 1 : 0)} of {filteredArticles.length} articles
                        </p>
                      </div>
                    )}

                    {/* No more articles message */}
                    {!hasMoreArticles && filteredArticles.length > 0 && (
                      <div className="text-center mt-12 py-8">
                        <div className="text-gray-400 text-4xl mb-4">🎉</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">You've reached the end!</h3>
                        <p className="text-gray-600">
                          You've seen all {filteredArticles.length} articles in this category.
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
                    <div className="text-gray-400 text-6xl mb-4">🔍</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">No articles found</h3>
                    <p className="text-gray-600 mb-6">
                      Try adjusting your search or filter criteria
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCategory('All');
                      }}
                      className="bg-[#EB662B] text-white px-6 py-3 rounded-lg hover:bg-[#d3551e] transition-colors"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/4">
              <div className="space-y-8">
                {/* Popular Articles */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Popular Articles</h3>
                  <div className="space-y-4">
                    {popularArticles.map((article, index) => (
                      <PopularArticleCard key={article.id} article={article} index={index} />
                    ))}
                  </div>
                </div>

                {/* Categories Widget */}
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Categories</h3>
                  <div className="space-y-3">
                    {categories.slice(1).map((category) => (
                      <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`block w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                          activeCategory === category
                            ? 'bg-[#EB662B] text-white'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <span className="font-medium">{category}</span>
                        <span className="float-right text-sm opacity-75">
                          {allArticles.filter(a => a.category === category).length}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Newsletter */}
                <div className="bg-gradient-to-br from-[#EB662B] to-orange-600 rounded-2xl shadow-sm p-6 text-white">
                  <h3 className="text-xl font-bold mb-3">Travel Insights</h3>
                  <p className="text-white/90 mb-4">
                    Get weekly travel tips and exclusive articles delivered to your inbox.
                  </p>
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                    <button className="w-full bg-white text-[#EB662B] font-semibold px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors">
                      Subscribe Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ArticlesPage;