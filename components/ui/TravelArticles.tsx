"use client";
import React from 'react';
import Link from 'next/link';

interface Article {
  id: number;
  imageUrl: string;
  altText: string;
  date: string;
  author: string;
  title: string;
  category: string;
}

const TravelArticlesSection: React.FC = () => {
  // Static articles data with direct image URLs - NO API CALLS
  const articles: Article[] = [
    {
      id: 1,
      imageUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop&q=80",
      altText: "African safari with wildlife",
      date: "April 06 2023",
      author: "Ali Tuftan",
      title: "Kenya vs Tanzania Safari: The Better African Safari Experience",
      category: "Trips",
    },
    {
      id: 2,
      imageUrl: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&h=400&fit=crop&q=80",
      altText: "Wildlife in Serengeti",
      date: "April 07 2023",
      author: "Emily Johnson",
      title: "Exploring the Serengeti: A Wildlife Adventure",
      category: "Trips",
    },
    {
      id: 3,
      imageUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop&q=80",
      altText: "African adventure travel",
      date: "April 08 2023",
      author: "Maxwell Rhodes",
      title: "Into the Wild: An Unforgettable Safari Journey",
      category: "Trips",
    },
  ];

  // Fallback images agar koi image load na ho
  const fallbackImages: {[key: string]: string} = {
    "article1": "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&h=400&fit=crop&q=80",
    "article2": "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&h=400&fit=crop&q=80",
    "article3": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop&q=80",
  };

  const ArticleCard: React.FC<{ article: Article }> = ({ article }) => {
    const [imgError, setImgError] = React.useState(false);

    const getImageSrc = () => {
      if (imgError) {
        return fallbackImages[`article${article.id}`] || `https://via.placeholder.com/600x400/4F46E5/FFFFFF?text=${encodeURIComponent(article.title)}`;
      }
      return article.imageUrl;
    };

    return (
      <Link 
        href={`/articles/${article.id}`} 
        className="flex flex-col bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden"
      >
        {/* Image Container */}
        <div className="relative w-full h-60 overflow-hidden">
          <img
            src={getImageSrc()}
            alt={article.altText}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onError={() => setImgError(true)}
          />
          {/* Category Badge */}
          <span className="absolute top-4 left-4 bg-white text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
            {article.category}
          </span>
        </div>

        {/* Content Section */}
        <div className="p-6 flex-1 flex flex-col">
          {/* Date and Author */}
          <p className="text-sm text-gray-500 mb-3">
            {article.date} <span className="mx-1">·</span> By {article.author}
          </p>
          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-[#EB662B] transition-colors duration-200 mb-4 flex-1">
            {article.title}
          </h3>
          {/* Read More */}
          <div className="flex items-center text-[#EB662B] font-medium text-sm mt-auto group-hover:translate-x-1 transition-transform duration-300">
            Read more
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Travel <span className="text-[#EB662B]">Articles</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Discover amazing travel stories, tips and guides from our expert writers
          </p>
          <Link
            href="/articles"
            className="inline-flex items-center text-[#EB662B] font-semibold hover:underline text-lg group"
          >
            View all articles
            <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article: Article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Link 
            href="/article"
            className="inline-block bg-[#EB662B] text-white font-bold px-8 py-4 rounded-xl hover:bg-[#d3551e] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Read More Articles
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TravelArticlesSection;