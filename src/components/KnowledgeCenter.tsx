import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  CheckCircle2, 
  Clock, 
  Droplets, 
  Sprout, 
  Layers, 
  ShieldAlert, 
  Cpu, 
  Calendar,
  ChevronDown,
  ChevronUp,
  Bookmark,
  Share2,
  Lightbulb
} from 'lucide-react';
import { KnowledgeArticle } from '../types';
import { KNOWLEDGE_ARTICLES } from '../data/mockData';

export const KnowledgeCenter: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedArticleId, setExpandedArticleId] = useState<string | null>(KNOWLEDGE_ARTICLES[0].id);
  const [bookmarkedArticles, setBookmarkedArticles] = useState<string[]>([]);

  const categories = [
    'All',
    'Irrigation Methods',
    'Organic Farming',
    'Fertilizer Management',
    'Pest Management',
    'Modern Techniques',
    'Seasonal Tips',
  ];

  const filteredArticles = KNOWLEDGE_ARTICLES.filter((article) => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.keyPoints.some((kp) => kp.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const toggleBookmark = (id: string) => {
    if (bookmarkedArticles.includes(id)) {
      setBookmarkedArticles(bookmarkedArticles.filter((a) => a !== id));
    } else {
      setBookmarkedArticles([...bookmarkedArticles, id]);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Irrigation Methods':
        return Droplets;
      case 'Organic Farming':
        return Sprout;
      case 'Fertilizer Management':
        return Layers;
      case 'Pest Management':
        return ShieldAlert;
      case 'Modern Techniques':
        return Cpu;
      case 'Seasonal Tips':
        return Calendar;
      default:
        return BookOpen;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title & Introduction */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Farmer Education & Agronomic Hub</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
          Farming Knowledge Centre
        </h1>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
          Clear, practical, and scientific agricultural guides written in plain language. Learn how to conserve water, restore natural soil fertility, protect crops sustainably, and enhance harvest yields.
        </p>
      </div>

      {/* Search and Category Filter Toolbar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-gray-50 text-gray-700 hover:bg-emerald-50 hover:text-emerald-800 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides (e.g. drip, bio, NPK)..."
              className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

        </div>
      </div>

      {/* Articles List / Accordions */}
      <div className="space-y-5">
        {filteredArticles.map((article) => {
          const isExpanded = expandedArticleId === article.id;
          const isSaved = bookmarkedArticles.includes(article.id);
          const Icon = getCategoryIcon(article.category);

          return (
            <div
              key={article.id}
              className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md ${
                isExpanded ? 'border-emerald-500 ring-2 ring-emerald-500/10' : 'border-gray-200'
              }`}
            >
              {/* Header Bar */}
              <div
                onClick={() => setExpandedArticleId(isExpanded ? null : article.id)}
                className="p-5 sm:p-6 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none hover:bg-emerald-50/20 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 uppercase tracking-wide">
                        {article.category}
                      </span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 hover:text-emerald-700 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs text-gray-500 max-w-2xl">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleBookmark(article.id);
                    }}
                    title="Bookmark guide"
                    className={`p-2 rounded-lg border transition-colors ${
                      isSaved
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                        : 'border-gray-200 text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-emerald-600' : ''}`} />
                  </button>

                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>
              </div>

              {/* Collapsible Detailed Content */}
              {isExpanded && (
                <div className="px-5 pb-6 sm:px-6 pt-2 border-t border-gray-100 space-y-6 animate-in fade-in">
                  
                  {/* Key Takeaways */}
                  <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4 text-emerald-600" />
                      <span>Key Takeaways for Farmers</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-emerald-950">
                      {article.keyPoints.map((kp, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{kp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Detailed Practical Explanation */}
                  <div className="space-y-3 text-sm text-gray-700 leading-relaxed font-sans">
                    {article.detailedContent.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Practical Field Action Checklist */}
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-800">
                      📋 Practical Field Action Checklist:
                    </h4>
                    <ul className="space-y-2 text-xs text-gray-700">
                      {article.actionChecklist.map((item, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-md bg-emerald-600 text-white flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                            {cIdx + 1}
                          </span>
                          <span className="pt-0.5">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
